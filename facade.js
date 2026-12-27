// 외벽 셰이더. 벽돌 줄눈, 창 깊이, 창틀, 블라인드, 실내를 미터 단위로 계산한다.
// 벽면 정점 속성: aWall = (벽 시작점부터 거리, 벽 길이, 지붕선 아래 깊이, 지면 위 높이), aSide = (벽 방향 x, z, 층수, 난수·음수면 창 없는 벽)
const FLOOR=3.85
// 재질: [외벽 색, 줄눈 종류, 창틀 색, 유리 색]. 줄눈 1 벽돌, 2 석재판, 3 미장, 4 막돌, 5 금속 골판, 6 유리 커튼월
const claddings={
 ochreBrick:['#c0a580',1,'#434949','#64858a'],
 russet:['#a35846',1,'#d4d3ce','#63808d'],
 brick:['#85594f',1,'#4a3f3a','#5d7076'],terra:['#a07a6c',1,'#e4e1da','#61767c'],white:['#dfddd5',3,'#6d757a','#5b7580'],
 gray:['#b3b7b7',2,'#414b51','#56717d'],stone:['#c3b8a6',2,'#565d62','#5b727c'],beige:['#d6c4a2',3,'#6f6154','#5c7075'],
 travertine:['#c9ab8e',2.3,'#565d62','#5b868c'],granite:['#b9b5ad',2.2,'#4f565b','#55656c'],silver:['#b4bcc1',2,'#56636c','#5d8296'],basalt:['#45484b',2.3,'#8c9294','#5d6c72'],
 redpanel:['#8a4f3c',2.2,'#3f4447','#56676c'],metal:['#a5adb2',5.4,'#5a6368','#5d7680'],darkmetal:['#666c70',5,'#3f464a','#4f787a'],orange:['#b98570',1,'#5a5552','#566870'],sand:['#d6c193',3,'#5a6063','#5b7a88'],peach:['#cfa98c',1,'#5a5552','#566870'],cream:['#e0d5be',2,'#5d6468','#5b7077'],
 paint:['#e9e8e3',3,'#5b6468','#56686f'],strata:['#b0a5a3',2.2,'#454c50','#5a7a80'],cyellow:['#d0ad48',5,'#333','#445'],cblue:['#5a728c',5,'#333','#445'],cred:['#b0402f',5,'#333','#445'],cwhite:['#dcdedb',5,'#555','#445'],
 taupe:['#978675',1,'#4a4f52','#5b7077'],navy:['#40566c',2.3,'#2f3c48','#5a7488'],plum:['#7a5f59',1,'#4a4643','#5d7076'],aqua:['#8dc0bd',6,'#4f8383','#36a199'],aquaw:['#e1e4e1',2,'#76908e','#3a9b93'],wbrick:['#dcdcd6',1,'#3d5a55','#5b7a80'],conc:['#c4c0b6',2.6,'#5a6063','#5a7078'],skyw:['#e2e4e2',2,'#708a9b','#3f8fc4'],bluepanel:['#2f8fae',2,'#2a5c70','#4d8ca3'],
 cobalt:['#6d9fc2',6,'#3d6685','#1c7fc4'],clear:['#d8dddc',6,'#d3d9d8','#a4c0bd'],teal:['#93aeac',6,'#566f70','#6aa39d'],azure:['#94a9b8',6,'#5b7081','#6b97b8'],sky:['#a9bcc9',6,'#5d7f96','#2f86bd'],wtile:['#e0e2df',2,'#87949b','#3d82ad'],ltile:['#c9cfd3',2,'#7c8a92','#4a83a6'],tan:['#b69a7c',1,'#6f6a63','#4f7f86'],pink:['#ad847b',2,'#d9d5cf','#5f7f8a'],copper:['#74564d',5,'#4a4440','#55656c'],
 slate:['#6f767d',2.3,'#3f464a','#56656c'],vblue:['#48709c',2,'#20364e','#4a7fa8'],vorange:['#dc5a2c',2,'#6e3a24','#59727c'],ochre:['#cda56a',3,'#5a5552','#5f7680'],apricot:['#d2b18c',1,'#5a5f60','#5f7680'],salmon:['#c39882',1,'#e4e1da','#61767c'],cocoa:['#6e5349',1,'#d3cec5','#56676d'],umber:['#8d6f64',1,'#d8d4cc','#5d7076'],mint:['#b9d3c6',3,'#5b6468','#56686f'],green:['#6f8f7c',2,'#4a5a52','#5b7a72'],ivy:['#4d6b33',4,'#3c5228','#3c5228'],
 amber:['#b9835f',1,'#5a5552','#566870'],rosy:['#a28578',1,'#e2ded6','#4f8790'],blush:['#dccac2',3,'#6d757a','#5b7580'],
 plaza:['#657988',7,'#425768','#58738f'],
 smoke:['#5d666b',6,'#3a4246','#5a6c74'],
 blue:['#4d7390',2,'#a7b6be','#5f8ca8'],glass:['#8fa5ad',6,'#4b5c66','#6c98a8'],rock:['#8e8274',4,'#4c4640','#56666a'],dark:['#54595b',5,'#33393b','#54707a']
}
// 입면: [칸 너비, 창 폭 비율, 창턱 높이, 창 높이, 창짝 수]
const openings={
 lab:[2.8,.61,.93,2.02,2],quad:[7,.82,.9,2.32,4],
 twins:[1.94,.5,.81,2.07,1],
 bays:[3.3,.66,.95,1.85,3],band:[3.9,.985,.95,1.75,4],slit:[2.7,.3,.7,2.35,1],panel:[3.6,.46,1,1.6,2],hall:[4.8,.6,2.1,1.15,3],
 low:[3.6,.6,.9,1.7,3],punch:[3.6,.38,1,1.35,2],pair:[3.1,.46,1,1.45,2],grid:[4.3,.68,.7,2.5,3],slot:[3,.52,.02,3.8,1],strip:[2.5,.3,.12,3.6,1],ribbon:[5.4,.985,1,1.6,5],wide:[5.4,.82,.9,1.9,4],shop:[4.4,.92,.5,2.8,3],dorm:[3.3,.46,.85,1.3,2],sparse:[7.5,.2,1.1,1.5,2],balcony:[4.1,.8,.12,2.9,2],blank:[4,.5,1,1,1],
 cw:[1.65,.955,.06,3.72,1],cwband:[1.5,.96,1.05,2.3,1],tile:[1.3,.95,.05,1.2,1],fins:[2.6,.7,.55,2.5,2],curtain:[3.3,.72,.8,2.1,3],default:[3.4,.62,.95,1.8,3]
}
// 걷기 위치에서 본 주변 건물과 나무를 유리창에도 반영한다.
// 큐브맵을 찍는 동안에는 같은 렌더 타깃을 읽지 않는다.
const streetCube={value:null},streetMix={value:0},streetOrigin={value:new THREE.Vector3()}
const facadeCache=new Map()
function finish(spec){
 const mat=spec.mat||'stone',form=openings[spec.form]?spec.form:'default',floor=spec.floor||(form==='tile'?1.3:FLOOR),key=mat+'-'+form+'-'+floor
 if(facadeCache.has(key))return facadeCache.get(key)
 const [clad,kind,trim,glass]=claddings[mat]
 const o=(kind>5.5&&!['cwband','tile','ribbon'].includes(form)?openings.cw:openings[form]).slice()
 if(floor!==FLOOR&&form!=='tile'&&(kind>5.5||['slot','strip','balcony','shop'].includes(form)))o[3]=Math.max(.6,floor-(FLOOR-o[3]));o[3]=Math.min(o[3],floor-o[2]-.05)
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.86,side:T.DoubleSide})
 m.customProgramCacheKey=()=>'facade'
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{uStreet:streetCube,uStreetMix:streetMix,uOrigin:streetOrigin,uClad:{value:new T.Color(clad)},uTrim:{value:new T.Color(trim)},uGlass:{value:new T.Color(glass)},
 uOpen:{value:new T.Vector4(...o)},uPanes:{value:o[4]},uKind:{value:kind},uFloor:{value:floor},uSun:{value:new T.Vector3(-1,1.45,.64).normalize()}})
 s.vertexShader='attribute vec4 aWall;attribute vec4 aSide;varying vec4 vWall;varying vec4 vSide;varying vec3 vPlace;\n'+
 s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWall=aWall;vSide=aSide;vPlace=(modelMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader=FACADE_HEAD+"\n"+s.fragmentShader
 .replace('#include <map_fragment>',FACADE_BODY)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.045,glassy);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=glassy*(uKind>5.5?.42:.1);')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normal+(viewMatrix*vec4(wobble,0.)).xyz);`)
 .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=inner;')
 }
 facadeCache.set(key,m);return m
}
const FACADE_HEAD=`
varying vec4 vWall;varying vec4 vSide;varying vec3 vPlace;
uniform samplerCube uStreet;uniform float uStreetMix;uniform vec3 uOrigin;
uniform vec3 uClad,uTrim,uGlass,uSun;uniform vec4 uOpen;uniform float uPanes,uKind,uFloor;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
// 줄눈: 화면에서 줄눈보다 픽셀이 커지면 평균 밝기로 서서히 바꿔 물결무늬를 막는다.
float joint(vec2 p,vec2 size,float w,vec2 px){
 vec2 d=(.5-abs(fract(p/size)-.5))*size;
 vec2 a=(1.-smoothstep(vec2(w)-px*.5,vec2(w)+px,d))*clamp(1.6-px/(size*.42),0.,1.);
 return max(a.x,a.y);
}
vec3 cladding(vec2 p,vec2 px,float seed){
 vec3 c=uClad;float stain=vnoise(p*vec2(.32,.2)+seed*17.),fine=vnoise(p*vec2(2.6,1.9)+seed);
 if(uKind<1.5){
 vec2 z=vec2(.215,.072);float row=floor(p.y/z.y);vec2 q=vec2(p.x+mod(row,2.)*z.x*.5,p.y);
 float near=1.-smoothstep(.022,.122,max(px.y,px.x*.41)),id=h21(vec2(floor(q.x/z.x),row));
 // 멀어질 때는 개별 줄눈을 면적 평균으로 바꾼다.
 float mortar=joint(q,z,.005,px)*clamp(.013/max(px.x,px.y),.14,1.);
 c*=.94+.1*fine+.1*(vnoise(p*vec2(.87,3.9))-.5);
 c*=1.+near*(id-.5)*.42;c*=1.-near*step(.88,id)*.38;
 c=mix(c,mix(uClad,vec3(.5,.46,.42),.55),mix(.058,mortar*.7,near));
 }else if(uKind<2.5){
 vec2 z=vec2(1.2,.64);c*=1.+(h21(floor(p/z)+seed)-.5)*(uKind>2.1?.2:.075);c*=1.-joint(p,z,.005,px)*.5;
 c*=1.+(h21(floor(p*140.))-.5)*.1*clamp(1.-px.x*70.,0.,1.);
 }else if(uKind<3.5){
 c*=1.-joint(p,vec2(6.6,3.85),.008,px)*.28;c*=.97+.05*fine;
 }else if(uKind<4.5){
 float row=floor(p.y/.34);vec2 q=vec2(p.x+h21(vec2(row,3.))*.7,p.y+.05*vnoise(p*3.));vec2 z=vec2(.62,.34);
 c*=.74+.5*h21(floor(q/z));c=mix(c,vec3(.3,.28,.25),joint(q,z,.017,px)*.75);
 }else if(uKind<5.5){
 float u=uKind>5.2?p.y:p.x,r=fract(u/.38),sharp=clamp(1.5-(uKind>5.2?px.y:px.x)/.1,0.,1.);c*=1.-(smoothstep(.86,.97,r)*.42-smoothstep(.0,.08,r)*.05)*sharp-.05*(1.-sharp);
 }
 return c*(.91+.13*stain+.05*fine);
}`
const FACADE_BODY=`
 float glassy=0.;vec3 inner=vec3(0.),wobble=vec3(0.);
 {
 float s=vWall.x,L=vWall.y,q=vWall.z,g=vWall.w,seed=abs(vSide.w);
 vec2 px=vec2(length(vec2(dFdx(s),dFdy(s))),length(vec2(dFdx(vPlace.y),dFdy(vPlace.y))))+1e-5;
 vec3 V=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-vPlace);
 vec3 along=vec3(vSide.x,0.,vSide.y),out_=vec3(-along.z,0.,along.x);
 if(dot(V,out_)<0.)out_=-out_;
 vec2 dir=-vec2(dot(V,along),V.y)/max(dot(V,out_),.09);
 float N=max(1.,floor(L/uOpen.x+.5)),bay=L/N,cell=min(floor(s/bay),N-1.),k=floor(q/uFloor+.0001);
 float x=s-(cell+.5)*bay,y=(k+1.)*uFloor-q,w=bay*uOpen.y*.5,lo=uOpen.z,hi=uOpen.z+uOpen.w;
 vec3 c=cladding(vec2(s,vPlace.y),px,seed);
 // 빗물 자국과 하부 오염
 c*=1.-.2*smoothstep(1.,0.,g)*vnoise(vec2(s*1.7,g*2.))-.1*smoothstep(.9,.0,q)*vnoise(vec2(s*3.,1.));
 if(uKind<5.5)c=mix(c,vec3(.43,.43,.41)*(.9+.16*h21(floor(vec2(s/.8,2.)))),1.-smoothstep(.42-px.y,.42+px.y,g));
 if(uKind>1.5&&uKind<5.5){float drip=vnoise(vec2(s*3.1+seed*9.,vPlace.y*.11)),run=vnoise(vec2(s*.9,vPlace.y*.35+seed));c*=1.-.24*smoothstep(.62,.95,drip)*smoothstep(.25,.8,run);}
 bool open_=vSide.w>0.&&(L>2.1||uKind>5.5&&L>.65)&&k<vSide.z&&q>.02&&(uKind>5.5?g>.35:g-(y-lo)>.3);
 float edge=min(w-abs(x),min(y-lo,hi-y)),fade=smoothstep(.55,1.7,max(px.x,px.y));
 float cover=open_?clamp(edge/max(px.x,px.y)+.5,0.,1.):0.;
 // 창대와 창 아래 물자국
 if(open_&&uKind<5.5){
 float sill=step(abs(x),w+.07)*step(lo-.1,y)*step(y,lo);
 c=mix(c,vec3(.62,.61,.58),sill*(1.-fade));
 c*=1.-.13*step(abs(x),w)*smoothstep(lo-1.1,lo-.1,y)*step(y,lo-.1)*vnoise(vec2(s*9.,cell));
 }
 if(open_&&uKind<5.5&&edge<0.){
 // 창틀과 하부 물끊기 아래의 얕은 음영
 c*=1.-.29*exp(edge*17.)*(1.-fade);
 }
 if(cover>0.){
 float D=uKind>5.5?.035:.17;vec2 p=vec2(x,y)+dir*D;
 vec3 v;float gl=0.;
 if(abs(p.x)>w||p.y<lo||p.y>hi){v=mix(uTrim,uClad,uKind<5.5?.75:.1)*(p.y>hi?.5:p.y<lo?1.05:.72);}
 else{
 // 햇빛이 벽 두께에 가려 유리에 지는 그림자
 float sn=dot(uSun,out_),shade=1.;
 if(sn>.02){vec2 a=p+vec2(dot(uSun,along),uSun.y)/sn*D;shade=(abs(a.x)>w||a.y>hi)?.42:1.;}
 float pw=2.*w/uPanes,pane=floor((p.x+w)/pw),fx=(p.x+w)-pane*pw,id=h21(vec2(cell+seed*91.,k*7.+pane));
 float wid=h21(vec2(cell*3.+seed*37.,k)),bar=uKind>5.5?.035:.045;
 float fr=min(min(fx,pw-fx),min(p.y-lo,hi-p.y));
 if(uKind<5.5&&uOpen.w>1.5)fr=min(fr,abs(p.y-(lo+uOpen.w*.27)));
 if(uKind>5.5&&uFloor>2.&&lo<.5)fr=min(fr,abs(p.y-1.02));
 float frame=1.-smoothstep(bar-px.x*.5,bar+px.x,fr);
 // 실내: 천장과 형광등, 또는 어두운 안쪽 벽
 vec3 room=vec3(.055,.062,.068)*(1.+id*.5);
 float tc=dir.y>.01?(max(3.2,uFloor*.85)-p.y)/dir.y:99.;
 if(tc<9.){vec2 r=vec2(p.x+dir.x*tc+cell*bay,tc);float lit=step(.62,wid);
 room=vec3(.13,.13,.12)*exp(-tc*.28)+lit*vec3(1.,.97,.86)*1.5*step(fract(r.x/2.6),.42)*step(fract(r.y/2.2),.12)*exp(-tc*.12);}
 float drop=wid<.3?0.:uOpen.w*(.12+.75*fract(wid*7.3+pane*.0));
 if(uKind<5.5&&p.y>hi-drop){float slat=fract((hi-p.y)/.05);room=mix(vec3(.5,.49,.45),vec3(.62,.6,.54),fract(wid*13.))*mix(1.,.72+.36*slat,clamp(1.6-px.y/.03,0.,1.))*.62*shade;}
 v=mix(uGlass*(uKind>5.5?.55:.16)*shade,uTrim*shade,frame);
 // 유리면 반사: 비스듬히 볼수록 하늘이 강하게 비친다.
 float facing=clamp(dot(V,out_),0.,1.),fres=.1+.9*pow(1.-facing,4.),up=-V.y;
 vec3 skyRef=mix(vec3(.62,.72,.79),vec3(.2,.38,.62),clamp(up*1.5,0.,1.));
 if(up<-.02)skyRef=vec3(.26,.29,.25);
 skyRef*=.8+.35*vnoise(vec2(s*.35+up*3.,vPlace.y*.4));
 inner=(room*(uKind>5.5?.3:.72)*(1.-fres)+skyRef*fres*(uKind>5.5?1.5:.8))*(1.-frame)*cover*(1.-fade);
 if(uStreetMix>.01){
 // 반사 벡터에 유리판별 미세한 휨과 관측 지점의 높이 차를 더한다.
 vec3 Npane=normalize(out_+along*((id-.5)*.022+.011*(fx/pw-.5))+vec3(0.,.009*(wid-.5),0.));
 vec3 ray=reflect(-V,Npane);
 vec3 delta=vPlace-uOrigin;
 vec3 offset=clamp(delta/42.,vec3(-.55),vec3(.55));
 vec3 local=textureCube(uStreet,normalize(ray+offset),.12).rgb;
 float strength=(1.-smoothstep(23.,86.,length(delta)))*uStreetMix;
 vec3 tint=mix(vec3(.75,.87,.96),uGlass,.35);
 vec3 coat=local*tint*(uKind>5.5?.65:.46)*(.65+fres);
 vec3 interior=room*(uKind>5.5?.17:.46)*(1.-fres);
 inner=mix(inner,(coat+interior)*(1.-frame)*cover*(1.-fade),strength);
 v*=1.-strength*.31*(1.-frame);
 }
 if(uKind>6.5){
 // 유리판마다 조금씩 다른 하늘 반사와 하층부의 어두운 띠
 float wash=smoothstep(-.22,.24,up+.035*(id-.5));
 vec3 tint=mix(vec3(.025,.047,.072),vec3(.21,.31,.44),wash);
 inner=mix(inner,tint*(.77+.14*id)*(1.-frame)*cover*(1.-fade),.46);
 v*=.68+.26*wash+.11*(wid-.5);
 }
 gl=1.-frame;
 wobble=(along*(id-.5)+vec3(0.,h21(vec2(id,2.))-.5,0.))*.035*gl*(1.-fade);
 }
 vec3 far_=uGlass*(uKind>5.5?.6:.34);
 #ifndef USE_ENVMAP
 v+=uGlass*.32*gl;far_+=uGlass*.16;
 #endif
 c=mix(c,mix(v,far_,fade),cover);glassy=cover*mix(gl,.55,fade);
 }
 if(fade>0.&&open_&&uKind<5.5){float share=uOpen.y*uOpen.w/uFloor;c=mix(c,mix(uClad*.95,uGlass*.45,share*.85),fade*.75);}
 diffuseColor.rgb*=c;
 }`
// 벽 하나를 창 배치 정보와 함께 배열에 쌓는다. 경사지를 위해 양 끝 지면 높이를 따로 잰다.
// 잔디, 잎, 아스팔트처럼 거친 면은 비스듬히 보아도 하늘이 비치지 않게 한다.
function matte(material){
 const before=material.onBeforeCompile
 material.onBeforeCompile=(s,r)=>{before.call(material,s,r);s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=vec3(0.);material.specularF90=0.;')}
 const key=material.customProgramCacheKey();material.customProgramCacheKey=()=>'matte'+key
 return material
}
function wallStore(){return {xyz:[],wall:[],side:[]}}
function pushWall(store,[x,z,a,b,len],bottom,top,floors,seed,blank){
 const g0=level(x,z),g1=level(a,b),dx=(a-x)/len,dz=(b-z)/len,mark=(seed%.97+.02)*(blank?-1:1)
 for(const [e,y] of [[0,bottom],[1,bottom],[1,top],[0,bottom],[1,top],[0,top]]){
 store.xyz.push(e?a:x,y,e?b:z);store.wall.push(e*len,len,top-y,y-(e?g1:g0));store.side.push(dx,dz,floors,mark)
 }
}
// 높이가 다른 윗변(경사지붕)과 층고를 받는 벽
// run = [둘레에서 시작 위치, 전체 둘레]: 곡면을 여러 조각으로 나눠도 창 배치가 이어진다.
function pushFace(store,[x,z,a,b,len],bottom,t0,t1,spec,seed,run=[0,len]){
 const g0=level(x,z),g1=level(a,b),dx=(a-x)/len,dz=(b-z)/len,high=Math.max(t0,t1),mark=(Math.abs(Math.sin(seed*7.1))%.97+.02)*(spec.form==='blank'?-1:1)
 const floors=Math.ceil((high-bottom)/(spec.floor||(spec.form==='tile'?1.3:FLOOR)))+1
 for(const [e,y] of [[0,bottom],[1,bottom],[1,t1],[0,bottom],[1,t1],[0,t0]]){
 store.xyz.push(e?a:x,y,e?b:z);store.wall.push(run[0]+e*len,run[1],high-y,y-(e?g1:g0));store.side.push(dx,dz,floors,mark)
 }
}
function wallMesh(store,spec){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(store.xyz,3))
 geo.setAttribute('aWall',new T.Float32BufferAttribute(store.wall,4));geo.setAttribute('aSide',new T.Float32BufferAttribute(store.side,4))
 geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,finish(spec));mesh.castShadow=mesh.receiveShadow=true;return mesh
}
