const SD={strike:"지정 위치 반경 95에 공격력×2.2 피해",bolt:"가까운 적(400 이내)에 공격력×3 + 주변 ×1 피해",shock:"주변 반경 150에 공격력×1.8 피해",dash:"적에게 돌진(300 이내), 없으면 170 이동. 도착지 반경 110에 ×1.6 피해",heal:"영웅 체력 +40, 병력 +25 회복(레벨 비례)",stun:"250 이내 적 2.5초 기절 + 공격력×1 피해",summon:"20초 동안 불멸의 귀인 2명 소환",warcry:"반경 200 적 1초 기절, 내 체력 +20",transform:"8초 변신: 이속 +30%, 공격 ×2, 공속 ×1.7",nova:"반경 380에 공격력×5 피해, 체력 +50",storm:"6초간 0.25초마다 반경 220에 공격력×1.5 피해",whirl:"7초간 0.25초마다 반경 220에 ×1.2 피해, 평타 ×1.5",rain:"6초간 0.25초마다 반경 220에 ×1.1 피해"};
const PD={lifesteal:"공격 피해의 15% 체력 회복",armor:"받는 피해 30% 감소",evade:"20% 확률로 공격 회피",rage:"체력 50% 이하면 공격 ×1.3",crit:"20% 확률로 2배 피해",thorns:"받는 피해의 30%를 공격자에게 반사"};
C.HEROES.forEach((h,i)=>{const d=document.createElement("div");d.className="card";d.innerHTML="<b>"+(i+1)+". "+h.n+"</b> <small>"+h.job+"</small><br>체력 "+h.hp+" · 사거리 "+h.rng+"<br><b>Q "+h.q.n+"</b> (쿨 "+h.q.cd+"초)<br><small>"+SD[h.q.type]+"</small><br><b>W "+h.w.n+"</b> (쿨 "+h.w.cd+"초)<br><small>"+SD[h.w.type]+"</small><br><b>패시브 "+h.e.n+"</b><br><small>"+PD[h.e.p]+"</small><br><b>R(Lv5) "+h.r.n+"</b> (쿨 "+h.r.cd+"초)<br><small>"+SD[h.r.type]+"</small>";d.onclick=()=>start(i);cards.appendChild(d)});
const hud=document.getElementById("hud"),pick=document.getElementById("pick"),endEl=document.getElementById("end"),mini=document.getElementById("mini").getContext("2d");
const ray=new THREE.Raycaster(),mv2=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
let mouseW={x:0,y:0},order=null,shake=0;
const marker=new THREE.Mesh(new THREE.RingGeometry(0.9,1.2,24),new THREE.MeshBasicMaterial({color:0x60ff80,transparent:true,side:THREE.DoubleSide}));marker.rotation.x=-Math.PI/2;marker.position.y=0.25;marker.visible=false;scene.add(marker);
function ground(cx,cy){mv2.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(mv2,camera);const p=new THREE.Vector3();if(ray.ray.intersectPlane(plane,p))return {x:p.x/S,y:p.z/S};return null}
function cast(slot){if(!G)return;const ok=C.useSkill(G,slot,mouseW.x,mouseW.y);if(ok)shake=slot==="r"?0.5:0.18}
const dmgEl=document.getElementById("dmg");
function floatNum(x,y,v,col,big){const p=new THREE.Vector3(x*S,4,y*S).project(camera);if(p.z>1)return;const d=document.createElement("div");d.className="dn";d.textContent=Math.round(v);d.style.left=((p.x+1)/2*innerWidth)+"px";d.style.top=((1-p.y)/2*innerHeight)+"px";d.style.color=col;d.style.fontSize=(big?26:17)+"px";dmgEl.appendChild(d);setTimeout(()=>d.remove(),900)}
addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("mousemove",e=>{if(screen!=="play"||!G)return;const g=ground(e.clientX,e.clientY);if(g)mouseW=g});
addEventListener("mousedown",e=>{if(screen!=="play"||!G||G.pick||G.over||G.won)return;if(e.target.tagName!=="CANVAS"||e.target.id==="mini")return;
 const g=ground(e.clientX,e.clientY);if(!g)return;mouseW=g;
 if(e.button===2){let tg=null,bd=70;for(const en of G.enemies){if(!C.targetable(G,en))continue;const d=Math.hypot(en.x-g.x,en.y-g.y);if(d<bd){bd=d;tg=en}}
  order=tg?{x:tg.x,y:tg.y,tg:tg}:{x:g.x,y:g.y,tg:null};marker.material.color.set(tg?0xff5040:0x60ff80)}
 else if(e.button===0)cast("q")});
document.getElementById("mini").addEventListener("mousedown",e=>{if(screen!=="play"||!G)return;const r=e.target.getBoundingClientRect();order={x:(e.clientX-r.left)/r.width*C.WW,y:(e.clientY-r.top)/r.height*C.WH,tg:null};marker.material.color.set(0x60ff80);e.stopPropagation()});
addEventListener("keydown",e=>{const k=e.key.toLowerCase();keys[k]=true;if([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(k))e.preventDefault();
 if(screen==="select"){const n=Number(k);if(n>=1&&n<=C.HEROES.length)start(n-1);return}
 if(!G)return;if(G.pick){if(k==="1"||k==="2"||k==="3")C.choose(G,Number(k)-1);return}
 if(G.over||G.won){if(k==="r"){screen="select";sel.style.display="flex";endEl.style.display="none"}return}
 if(k==="q")cast("q");if(k==="w"||k===" ")cast("w");if(k==="r")cast("r");if(k==="e")C.capture(G);
 if("12345".includes(k)&&k.length===1)C.recruit(G,Number(k)-1)});
addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false});
function renderHud(){
 const sk=[["Q",G.hero.q,G.cds.q],["W",G.hero.w,G.cds.w],["R",G.hero.r,G.cds.r]];
