  camera.position.x+=(hx-camera.position.x)*0.12;camera.position.z+=(hz+19-camera.position.z)*0.12;camera.position.y=24;camera.lookAt(camera.position.x,1,camera.position.z-18);if(shake>0){shake-=dt;const a=Math.min(1,shake*4)*0.9;camera.position.x+=(Math.random()-0.5)*a;camera.position.y+=(Math.random()-0.5)*a}
  syncPool(eMesh,G.enemies,makeEnemy,(e,m)=>{const x=e.x*S,z=e.y*S;m.position.set(x,0,z);face(m,x,z,T);const r=Math.max(0,e.hp/e.mhp);m.userData.fg.scale.x=r;{const pq=new THREE.Quaternion();m.getWorldQuaternion(pq);pq.invert();m.userData.bar.quaternion.copy(pq.multiply(camera.quaternion))}
   if(m.userData.lab){const ward=e.ward;m.userData.lab.material.opacity=ward?0.7:1}},seenE);
  syncPool(tMesh,G.troops,makeTroop,(u,m)=>{const x=u.x*S,z=u.y*S;m.position.set(x,0,z);face(m,x,z,T)},seenT);
  syncPool(fMesh,G.fx,f=>{if(f.shot){const a=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.18,2.6),new THREE.MeshBasicMaterial({color:new THREE.Color(f.c)}));a.userData.shot=1;a.userData.t0=f.t;return a}const r=new THREE.Mesh(new THREE.RingGeometry(0.85,1,48),new THREE.MeshBasicMaterial({color:new THREE.Color(f.c),transparent:true,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=0.3;r.scale.setScalar(f.r*S);return r},(f,m)=>{if(m.userData.shot){const pr=Math.min(1,1-f.t/m.userData.t0),ex=f.x*S,ez=f.y*S,sx=f.fx*S,sz=f.fy*S;m.position.set(sx+(ex-sx)*pr,4+Math.sin(pr*3.14)*1.2,sz+(ez-sz)*pr);m.rotation.y=Math.atan2(ex-sx,ez-sz);return}m.position.x=f.x*S;m.position.z=f.y*S;m.material.opacity=Math.max(0,Math.min(1,f.t*2))},seenF);
  for(let i=0;i<G.camps.length;i++){const c=G.camps[i],cg=campG[i];if(c.lit&&!cg.lit){cg.lit=true;cg.fl.visible=true;cg.L.intensity=3}if(cg.fl.visible)cg.fl.scale.y=2+Math.sin(T*8+i)*0.3}
  while(lampLights.length<G.lamps.length){const l=G.lamps[lampLights.length];const L=new THREE.PointLight(0xffa040,2.6,l.r*S*1.6);L.position.set(l.x*S,7,l.y*S);scene.add(L);lampLights.push(L)}
  if(!G.over&&!G.won)renderHud();else renderHud()}
 else{camera.position.set(WS/2+Math.sin(T*0.15)*60,40,WS/2+Math.cos(T*0.15)*60+30);camera.lookAt(WS/2,0,WS/2)}
 renderer.render(scene,camera);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__game={start:start,state:()=>({screen:screen,G:G?{hp:G.hp,t:G.t,enemies:G.enemies.length}:null})};


let moved=false;
addEventListener("mousemove",()=>{moved=true});
addEventListener("keydown",()=>{if(!moved&&G)mouseW={x:G.px,y:G.py}},true);
const miniGo2=e=>{if(screen!=="play"||!G)return;const r=document.getElementById("mini").getBoundingClientRect();order={x:(e.clientX-r.left)/r.width*C.WW,y:(e.clientY-r.top)/r.height*C.WH,tg:null};marker.material.color.set(0x60ff80)};
for(const ev of ["pointerdown","click"])document.getElementById("mini").addEventListener(ev,miniGo2);
window.__dbg={C:C,g:()=>G,cast:cast,ord:()=>order,mw:()=>mouseW};addEventListener("error",e=>{window.__err=(window.__err||"")+"|"+e.message});
window.__dbg={C:C,g:()=>G,cast:cast,ord:()=>order,mw:()=>mouseW};addEventListener("error",e=>{window.__err=(window.__err||"")+"|"+e.message});

