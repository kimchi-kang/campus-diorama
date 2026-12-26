// Each entry specifies cladding, glazing ratio, panel joints and a measured or estimated silhouette.
const palettes={
 brick:['#984f3d',0,'#573a33'],terra:['#b77556',0,'#e2ded8'],white:['#e3e1da',4,'#808486'],
 gray:['#b8bdbe',2,'#435259'],stone:['#c0b3a0',1,'#565d62'],beige:['#d4c4ae',1,'#725543'],
 blue:['#51778a',3,'#9eafb8'],glass:['#74909c',3,'#485d6a'],rock:['#8e8274',1,'#534d43'],dark:['#575c5c',2,'#4e5455']
}
function customFront(spec,door,len,y,top,at,r,sign){
 if(!spec.mat||len<5)return
 const height=top-y,W=Math.min(18,len*.8),color=new T.Color(palettes[spec.mat][0]),dark=new T.Color(palettes[spec.mat][2])
 if(height<4)return
 const h=height-3.8
 if(['tower','sides','curtain','portal'].includes(spec.form)){
 const w=Math.min(len*.32,6.8),H=spec.form==='portal'?Math.min(4.4,h):h
 for(const s of [-1,1])door(s*(w*.5+.24),.75,3.6,.47,H+.54,1.7,spec.form==='sides'?0xf0ede2:color)
 door(0,.74,3.62,w,H,1.29,spec.form==='portal'?dark:0x90abbd,glassBox)
 for(let i=-2;i<=2;i++)door(i*w/5,1.44,3.68,.07,H,.1,dark)
 for(let i=1.8;i<H;i+=1.95)door(0,1.44,3.65+i,w,.084,.12,dark)
 door(0,.8,3.65+H,w+.96,.41,2,0xe0dfd7)
 }
 if(spec.form==='colonnade'||spec.form==='fins'){
 const n=spec.form==='fins'?12:6
 for(let j=0;j<n;j++)door(W*(j/(n-1)-.5),spec.form==='fins'?.6:1.96,-.8,spec.form==='fins'?.19:.64,height+1,1.1,color)
 door(0,1.14,height-.24,W+.97,.64,3.7,color)
 }
 if(spec.form==='balcony'){
 for(let a=3.85;a<height-.5;a+=3.85){
 door(0,.8,a,W,.2,1.8,0xdcdedc)
 for(let i=0;i<=W;i+=.72)door(i-W/2,1.63,a,.048,1.26,.058,dark)
 for(let i of [.55,1.2])door(0,1.63,a+i,W,.055,.08,dark)
 }}
 if(spec.form==='arch'||spec.form==='gable'){
 const [x,z]=at(0,.54)
 const arch=new T.Mesh(new T.TorusGeometry(2.3,.29,9,32,Math.PI),new T.MeshStandardMaterial({color:spec.form==='gable'?0xab9c82:0x89422f}))
 arch.rotation.y=r;arch.position.set(x,y+3.38,z);arch.castShadow=true;model.add(arch)
 for(const s of [-1,1])door(s*2.3,.52,.2,.57,3.2,.64,color)
 }
 if(spec.form==='cap'||spec.form==='low')door(0,.97,height-.06,len+1.35,.37,3.75,0xd3c7b2)
 if(spec.form==='bays'){
 for(const s of [-1,1])door(s*W*.42,.45,0,.95,height+.42,1.2,color)
 }
}
function roofForm(spec,p,top,id){
 if(!['gable','hall','dome'].includes(spec.form))return false
 let longest=0,angle=0
 eachEdge(p,(x,z,a,b,len,r)=>{if(len>longest){longest=len;angle=r}})
 const cos=Math.cos(angle),sin=Math.sin(angle)
 const u=p.map(([x,z])=>x*cos-z*sin),v=p.map(([x,z])=>x*sin+z*cos)
 const min=Math.min(...u),max=Math.max(...u),left=Math.min(...v),right=Math.max(...v)
 const w=max-min,d=right-left,h=Math.min(d*.25,5.4)
 if(spec.form==='dome'){
 const center=new T.Vector3((min+max)/2*cos+(left+right)/2*sin,top,(left+right)/2*cos-(min+max)/2*sin)
 const m=new T.Mesh(new T.SphereGeometry(1,48,14,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:0x83a89c,roughness:.47}))
 m.position.copy(center);m.rotation.y=angle;m.scale.set(w*.46,Math.min(d*.34,8),d*.43)
 m.castShadow=true;m.userData.idx=id;model.add(m);pickables.push(m);return true
 }
 if(Math.abs(T.ShapeUtils.area(shapePoints(p)))<w*d*.68){
 const tri=T.ShapeUtils.triangulateShape(shapePoints(p),[])
 const meshData=[]
 function push(a,b,c){
 const dist=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1])
 if(Math.max(dist(a,b),dist(b,c),dist(c,a))>2){
 const mid=(q,r)=>[(q[0]+r[0])/2,(q[1]+r[1])/2]
 const A=mid(a,b),B=mid(b,c),C=mid(c,a)
 push(a,A,C);push(A,b,B);push(B,c,C);push(A,B,C);return
 }
 for(const [x,z] of [a,b,c]){
 let height=h
 eachEdge(p,(u,v,m,n)=>{const [e,f]=closestPoint(x,z,u,v,m,n);height=Math.min(height,Math.hypot(x-e,z-f)*.59)})
 meshData.push(x,top+.22+height,z)
 }
 }
 for(const [a,b,c] of tri)push(p[a],p[b],p[c])
 const shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute(meshData,3));shape.computeVertexNormals()
 const lid=new T.Mesh(shape,new T.MeshStandardMaterial({color:spec.mat==='rock'?0x415961:0x9da9aa,side:T.DoubleSide}))
 lid.castShadow=lid.receiveShadow=true;lid.userData.idx=id;model.add(lid);pickables.push(lid)
 return true
 }
 const X=(min+max)/2,Z=(left+right)/2
 const triangle=new T.Shape()
 triangle.moveTo(-d/2,0);triangle.lineTo(0,h);triangle.lineTo(d/2,0)
 const mesh=new T.Mesh(new T.ExtrudeGeometry(triangle,{bevelEnabled:false,depth:w}),new T.MeshStandardMaterial({color:spec.mat==='rock'?0x554e43:0xa4abae,side:T.DoubleSide}))
 mesh.rotation.y=angle+Math.PI/2
 mesh.position.set(min*cos+Z*sin,top,-min*sin+Z*cos)
 mesh.userData.idx=id;mesh.castShadow=mesh.receiveShadow=true
 model.add(mesh);pickables.push(mesh)
 for(const s of [-1,1]){
 const a=Z+s*d/4
 dummy.position.set(X*cos+a*sin,top+h/2+.12,-X*sin+a*cos)
 dummy.rotation.set(s*Math.atan2(h,d*.5),angle,0,'YXZ');dummy.scale.set(w+.68,.22,Math.hypot(h,d/2)+.72);dummy.updateMatrix()
 batch.get(cube).push([dummy.matrix.clone(),spec.mat==='rock'?0x435850:0x9ba6a7])
 }
 return true
}
function recordInfo(i){
 const b=targets[i],ref=D.comparison[i],box=document.getElementById('meta')
 if(!ref)return
 const desc=document.createElement('div')
 desc.className='comparison'
 desc.textContent=ref.state+(ref.guess?' · 외벽 추정':'')
 if(ref.src){
 const link=document.createElement('a')
 link.target='_blank';link.rel='noopener';link.href=ref.src;link.textContent=ref.src.includes('kakao')?'현장 보기 ↗':'건물 사진 ↗'
 desc.append('　',link)
 }
 for(const a of ref.angles||[]){
 const link=document.createElement('a')
 link.href=a.url;link.target='_blank';link.rel='noopener';link.title=a.note
 link.textContent=a.source.replace('네이버 거리뷰 ','네이버 ').replace('강원대 공식 사진','공식 사진')+' ↗'
 desc.append('　',link)
 }
 box.append(desc)
}
