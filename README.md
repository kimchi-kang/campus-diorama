# 캠퍼스 디오라마

**바로 보기: https://kimchi-kang.github.io/campus-diorama/**

각 대학의 공식 자료가 아니라 개인이 만든 모형입니다.

`index.html` 파일 하나에 국립대 10곳의 3D 캠퍼스가 모두 들어 있습니다. 더블클릭해 열고 학교를 고르면 됩니다. 브라우저에서 WebGL 하드웨어 가속을 켜야 합니다. 위성영상과 로드뷰 링크를 빼면 인터넷 없이 작동합니다.

## 조작

| 보기 | 조작 |
|---|---|
| 조감도, 평면 지도 | 끌기: 옮기기 / 오른쪽 버튼 또는 Shift + 끌기: 돌리기·기울이기 / 휠: 확대 / 건물 클릭: 가까이 보기 |
| 걷기 | WASD: 걷기 / ← →, 끌기: 돌아보기 / Shift: 달리기 / 바닥이나 건물 클릭: 그곳까지 걸어가기 / 작은 지도 클릭: 바로 이동 / Esc: 조감도 |
| 트랙패드 | 두 손가락 밀기: 옮기기(걷기에서는 둘러보기) / 벌리기·오므리기: 확대·축소(걷기에서는 앞뒤 이동) / Option + 두 손가락: 돌리기·기울이기 / 비틀기: 돌리기(Safari) / 두 번 탭: 확대 |
| 휴대폰 걷기 | 왼쪽 원: 걷기 / 화면 끌기: 돌아보기 |

`/`를 누르면 건물 찾기로 갑니다. 왼쪽 위 학교 이름을 누르면 다른 학교로 바꿀 수 있습니다.

바로 가는 주소: `index.html#inu`, `#inu/walk`(본부 앞), `#inu/library`(도서관 앞), `#inu/b12`(12번 건물 앞). 학교 코드는 knu, kangwon, seoultech, pnu, pknu, cbnu, jbnu, jnu, inu, cnu입니다.

## 어디까지 실제와 같은가

- 1,177개 지도 윤곽 중 1,176개는 학교별 설계 코드로 만들고 인천대 공중보행로는 별도로 처리합니다. 부속 구조물과 이름 없는 윤곽도 포함합니다.
- 공식 사진, 카카오 로드뷰, 네이버 거리뷰 등으로 외관 일부를 대조한 항목은 719개입니다. 나머지 458개는 주변 건물과 위성 윤곽을 토대로 추정했습니다. 보이는 면이 제한돼 창 개수와 현관 치수, 뒤쪽 높이 등은 자료가 있어도 다를 수 있습니다. 건물별 출처와 대조 메모는 `buildings.html`에서 확인할 수 있습니다.
- 운동장, 트랙, 흙 운동장, 테니스장 색, 전남대 용지의 섬은 위성영상에 맞췄습니다.
- 나무, 관목, 벤치, 숲길 난간과 안내판, 옥상 설비의 위치와 언덕 높이는 추정입니다. 층수도 지도나 사진에 없으면 추정입니다. 보행 안내용으로 사용하지 마세요.

## 자료 출처

건물과 도로는 © OpenStreetMap contributors, ODbL 1.0 (https://www.openstreetmap.org/copyright)입니다. 고도는 Mapzen Terrain Tiles (https://registry.opendata.aws/terrain-tiles/)를 보간한 상대 높이입니다. 위성영상은 Esri World Imagery (https://www.arcgis.com/home/item.html?id=2a060171c43e44888911e0d89145fd0c)이며 버튼을 누를 때만 불러옵니다. 렌더러는 Three.js r160(MIT 라이선스, https://github.com/mrdoob/three.js/blob/r160/LICENSE)입니다. 공식 사진과 로드뷰는 참고만 했고 결과물에 넣지 않았습니다.

## 다시 만들기

`node atlas.mjs`가 `app.html`(화면), `controls.js`(카메라와 조작), `world.js` 등 엔진 코드, `data/`, `designs/`, `thumbs/`를 묶어 `index.html`과 `buildings.html`을 만듭니다. 첫 화면 사진은 `node thumbs.cjs`로 새로 찍습니다.
