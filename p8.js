 let h="<div class='pn'><b>"+G.hero.n+"</b> Lv."+G.lvl+"<div class='bar'><i style='width:"+Math.max(0,G.hp/G.mhp*100)+"%;background:#c0392b'></i><span>체력 "+Math.ceil(G.hp)+"/"+G.mhp+"</span></div><div class='bar sm'><i style='width:"+Math.min(100,G.xp/G.need*100)+"%;background:#b8962a'></i></div>기름 "+G.oil+" · 점령 "+G.camps.filter(c=>c.lit).length+"/5 · 병력 "+G.troops.length+"/8</div>";
 h+="<div class='sk'>"+sk.map(s=>{const lock=s[0]==="R"&&G.lvl<5;return "<div class='sl "+(lock||s[2]>0?"cd":"")+"'><b>"+s[0]+"</b> "+s[1].n+"<br>"+(lock?"Lv5 해금":(s[2]>0?Math.ceil(s[2])+"초":"사용 가능"))+"</div>"}).join("")+"</div>";
 for(const c of G.camps){if(!c.lit&&Math.hypot(G.px-c.x,G.py-c.y)<150&&!G.enemies.some(e=>e.camp===c.id))h+="<div class='tip'>E: 등불 세우기 (기름 "+c.cost+")</div>"}
 if(G.msg&&G.msg!==lastMsg){lastMsg=G.msg;msgT=3.5}
 if(msgT>0)h+="<div class='msg'>"+G.msg+"</div>";
 h+="<div class='help'>우클릭 이동·공격 · 좌클릭/Q 스킬 · W R 스킬 · 미니맵 클릭 이동 · WASD · E 점령 · 1~5 병력 모집 · R 다시</div>";
 hud.innerHTML=h;
 if(G.pick){pick.style.display="flex";pick.innerHTML="<h2>레벨 업! 하나 고르세요 (1/2/3)</h2><div id='pc'>"+G.pick.map((u,i)=>"<div class='card' data-i='"+i+"'><b>"+(i+1)+". "+u.n+"</b><br>"+u.d+"</div>").join("")+"</div>";
  pick.querySelectorAll(".card").forEach(el=>{el.onclick=()=>C.choose(G,Number(el.dataset.i))})}else pick.style.display="none";
 if(G.over||G.won){endEl.style.display="flex";endEl.innerHTML="<h2>"+(G.won?"마왕 발두르크를 쓰러뜨렸다. 성화가 돌아온다":G.hero.n+"은(는) 어둠에 삼켜졌다")+"</h2><p>처치 "+G.kills+" · 레벨 "+G.lvl+" · "+Math.round(G.t)+"초</p><p>R 키로 영웅 다시 고르기</p>"}
 mini.fillStyle="rgba(0,0,0,.7)";mini.fillRect(0,0,180,180);
 for(const l of G.lamps){mini.fillStyle="rgba(255,170,60,.3)";mini.beginPath();mini.arc(l.x/C.WW*180,l.y/C.WH*180,l.r/C.WW*180,0,6.283);mini.fill()}
 for(const c of G.camps){mini.fillStyle=c.lit?"#ffb347":"#c04040";mini.fillRect(c.x/C.WW*180-2,c.y/C.WH*180-2,4,4)}
 mini.fillStyle="#d03060";mini.fillRect(86,86,8,8);mini.fillStyle="#fff";mini.fillRect(G.px/C.WW*180-2,G.py/C.WH*180-2,4,4)}
function syncPool(map,list,make,place,seen){seen.clear();for(const o of list){seen.add(o);let m=map.get(o);if(!m){m=make(o);scene.add(m);map.set(o,m);m.userData.px=o.x*S;m.userData.pz=o.y*S}place(o,m)}
 for(const [o,m] of map){if(!seen.has(o)){scene.remove(m);map.delete(o)}}}
const seenE=new Set(),seenT=new Set(),seenF=new Set();
function face(m,x,z,t){const dx=x-m.userData.px,dz=z-m.userData.pz;let mv=false;if(Math.abs(dx)+Math.abs(dz)>0.002){const ty=Math.atan2(dx,dz);let d=ty-m.rotation.y;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;m.rotation.y+=d*0.25;mv=true}
 m.userData.px=x;m.userData.pz=z;const b=m.userData.body;if(b)b.position.y=mv?Math.abs(Math.sin(t*9+x))*0.25:0}
let last=performance.now(),T=0;
function loop(now){const dt=Math.min(0.05,(now-last)/1000);last=now;T+=dt;if(msgT>0)msgT-=dt;
 if(screen==="play"&&G){let mx=0,my=0;if(keys["w"]||keys["arrowup"])my-=1;if(keys["s"]||keys["arrowdown"])my+=1;if(keys["a"]||keys["arrowleft"])mx-=1;if(keys["d"]||keys["arrowright"])mx+=1;
  if(mx||my)order=null;
  if(order&&order.tg){if(order.tg.hp>0){order.x=order.tg.x;order.y=order.tg.y}else order=null}
  if(order){const dx=order.x-G.px,dy=order.y-G.py,dd=Math.hypot(dx,dy),stop=order.tg?Math.max(20,G.rng*0.8):10;if(dd>stop){mx=dx/dd;my=dy/dd}else order=null}
  marker.visible=!!order;if(order){marker.position.x=order.x*S;marker.position.z=order.y*S;marker.scale.setScalar(1+Math.sin(T*8)*0.15)}
  const snap=G.enemies.map(e=>[e,e.hp]),hp0=G.hp;
  C.step(G,dt,mx,my);
  for(const s of snap){const dmg=s[1]-Math.max(0,s[0].hp);if(dmg>=1)floatNum(s[0].x,s[0].y,dmg,s[0].boss?"#ffa040":"#ffe060",dmg>40)}
  if(hp0-G.hp>=1){floatNum(G.px,G.py,hp0-G.hp,"#ff4040",hp0-G.hp>20);shake=Math.max(shake,0.08)}
  const hx=G.px*S,hz=G.py*S;heroMesh.position.set(hx,0,hz);heroLight.position.set(hx,6,hz);
  {const dx=mx,dz=my;let mv=false;if(dx||dz){const ty=Math.atan2(dx,dz);let d=ty-heroMesh.rotation.y;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;heroMesh.rotation.y+=d*0.3;mv=true}
   heroMesh.userData.body.position.y=mv?Math.abs(Math.sin(T*10))*0.25:0}
