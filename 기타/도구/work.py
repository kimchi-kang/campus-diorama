"""학교별 작업 등록과 빌드 잠금. 편집은 학교별 원본에서 하고 복사본은 읽기만 한다."""
import fcntl
import json
import os
from pathlib import Path
import secrets
import shutil
import subprocess
import sys
import tempfile

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parents[1]
STATE = ROOT / '기타/병렬'
SCHOOLS = json.loads((ROOT / '기타/자료/학교.json').read_text(encoding='utf-8'))
USAGE = 'work.py status | start 학교코드|common | end 학교코드|common 작업번호 [--package]'


def lock(name):
    STATE.mkdir(exist_ok=True)
    handle = (STATE / (name + '.lock')).open('a')
    try:
        fcntl.flock(handle, fcntl.LOCK_EX if name == '통합' else fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        sys.exit(f'{name} 작업 중입니다. 실행이 끝나면 다시 시도하세요.')
    return handle


def active():
    return sorted(p.stem for p in STATE.glob('*.active'))


def require_idle():
    busy = active()
    if busy:
        sys.exit('통합 작업 보류. 진행 중: ' + ', '.join(busy))


def global_guard():
    # package.sh가 이미 잠금을 보유한 하위 명령은 다시 잠그지 않는다.
    parent = os.environ.get('CAMPUS_PACKAGE_ROOT')
    if parent and ROOT.samefile(parent):
        return None
    handle = lock('통합')
    require_idle()
    return handle


def snapshot():
    # 등록이 하나도 없을 때만 교체한다. 수집 자료·검토 원본은 복사하지 않는다.
    with tempfile.TemporaryDirectory(dir=STATE) as temp:
        base = STATE / '기준'
        base.mkdir(exist_ok=True)
        for code, name in SCHOOLS.items():
            for ext in ('.json', '.js', '.jpg'):
                filename = code + ext
                src = ROOT / '학교별' / name / filename
                dest = base / filename
                if src.exists():
                    shutil.copyfile(src, Path(temp) / filename)
                    os.replace(Path(temp) / filename, dest)
                elif ext == '.json':
                    sys.exit(f'학교 자료 없음: {src}')
                else:
                    dest.unlink(missing_ok=True)


def run_locked(command, handle, **env):
    # 부모가 중단돼도 실행 중인 자식이 종료될 때까지 잠금을 유지한다.
    result = subprocess.run(command, cwd=ROOT, env={**os.environ, **env},
                            pass_fds=(handle.fileno(),))
    if result.returncode:
        sys.exit(result.returncode)


def package(handle):
    require_idle()
    run_locked(['bash', TOOLS / 'package.sh'], handle, CAMPUS_PACKAGE_ROOT=str(ROOT))


def studio_watch(code):
    # 한 학교에 감시자 하나만 허용한다. 대기 중에는 학교 잠금을 보유하지 않는다.
    marker = STATE / (code + '.active')
    with lock('studio-' + code):
        with lock('통합'), lock(code):
            if not marker.exists():
                sys.exit('해당 학교 등록 필요')
            token = marker.read_text()
        print('대기', flush=True)
        for line in sys.stdin:
            if line.strip() != '시작':
                sys.exit('제작 요청 확인')
            # 이미 실행 중인 atlas 빌드를 기다릴 때 다른 학교를 막지 않는다.
            with (STATE / (code + '.lock')).open('a') as local:
                fcntl.flock(local, fcntl.LOCK_EX)
                if not marker.exists() or marker.read_text() != token:
                    return
                print('허용', flush=True)
                if sys.stdin.readline().strip() != '완료':
                    return
            print('대기', flush=True)


def main(args):
    if len(args) == 2 and args[0] == 'studio-watch' and args[1] in SCHOOLS:
        return studio_watch(args[1])
    if args[:1] == ['studio'] and args[-1:] == ['--persistent']:
        sys.exit(subprocess.call(['node', TOOLS / 'studio.cjs', *args[1:]], cwd=ROOT))

    if args == ['status']:
        print('진행 중:', ', '.join(active()) or '없음')
        return
    if args == ['package']:
        with lock('통합') as handle:
            package(handle)
        return
    if args and args[0] in ('atlas', 'thumbs', 'studio'):
        tool, *codes = args
        options = []
        if tool == 'studio':
            if len(codes) < 2:
                sys.exit('studio 학교코드 survey | building 동번호 | zone 동번호 [반경m] | full')
            codes, options = codes[:1], codes[1:]
        if any(c not in SCHOOLS for c in codes) or (tool == 'atlas' and len(codes) > 1):
            sys.exit('학교 코드 확인')
        cmd = ['node', TOOLS / ('atlas.mjs' if tool == 'atlas' else tool + '.cjs'), *codes, *options]
        handle = lock('통합')
        if codes and active():
            if len(codes) != 1 or codes[0] not in active():
                sys.exit('등록한 학교 한 곳만 실행하세요.')
            local = lock(codes[0])
            handle.close()
            handle = local
        elif tool in ('atlas', 'studio') and codes:
            sys.exit('먼저 work.py start ' + codes[0] + ' 실행')
        else:
            require_idle()
        run_locked(cmd, handle, CAMPUS_TOOL=tool)
        return
    if len(args) < 2 or args[1] not in (*SCHOOLS, 'common'):
        sys.exit(USAGE)
    action, code, *rest = args
    marker = STATE / (code + '.active')
    with lock('통합') as handle, lock(code):
        if action == 'start' and not rest:
            busy = active()
            if code in busy or 'common' in busy or (code == 'common' and busy):
                sys.exit('작업 중복: ' + ', '.join(busy))
            if not busy and code != 'common':
                snapshot()
            token = secrets.token_hex(8)
            with marker.open('x') as f:
                f.write(token)
            print(f'{code} 작업번호 {token}')
            return
        if action != 'end' or len(rest) not in (1, 2) or rest[1:] not in ([], ['--package']):
            sys.exit(USAGE)
        if not marker.exists() or marker.read_text() != rest[0]:
            sys.exit('등록된 작업번호와 일치하지 않습니다.')
        marker.unlink()
        print(code, '등록 해제', flush=True)
        if rest[1:]:
            if active():
                print('남은 작업 종료 후 통합:', ', '.join(active()))
            else:
                package(handle)


if __name__ == '__main__':
    main(sys.argv[1:])
