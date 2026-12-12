 else if(e.t==="orc")g=humanoid({cloth:0x3a4a2a,skin:0x4d6b3a,eye:0xff3020,weapon:"axe",scale:1.25});
 else g=mage({c:0x2a1a4a,scale:1.1});
 const bar=new THREE.Group();const bg=mesh(new THREE.PlaneGeometry(2,0.22),new THREE.MeshBasicMaterial({color:0x220000,depthTest:false}));
 const fgG=new THREE.PlaneGeometry(2,0.2);fgG.translate(1,0,0);const fg=mesh(fgG,new THREE.MeshBasicMaterial({color:0xee3333,depthTest:false}));fg.position.set(-1,0,0.01);bar.add(bg);bar.add(fg);
 bar.position.y=(e.lord?10.5:(e.demon?5.4:(e.boss?4.8:3.2)));bar.scale.setScalar(e.lord?3:(e.demon?1.6:1));g.add(bar);g.userData.bar=bar;g.userData.fg=fg;g.userData.top=bar.position.y;
 if(e.boss){const l=label(e.n,e.lord?"#ff8aa0":"#ffb0a0",e.lord?9:5);l.position.y=bar.position.y+(e.lord?2.4:1.0);g.add(l);g.userData.lab=l}
 return g}
function makeTroop(u){const o={cloth:parseInt((u.col||"#8cf").slice(1),16),skin:0xe0c0a0,scale:0.9,weapon:u.k==="gung"?"bow":(u.k==="chang"?"spear":(u.k==="sik"||u.k==="sum"?"staff":"sword")),shield:u.k==="chang"?0x8a8a9a:0};
 if(u.k==="geurim"){o.cloth=0x3a2a5a;o.eye=0xc080ff}
 const g=humanoid(o);
 if(u.k==="gih"){const h=quad({c:0x7a5a3a,scale:1.1});h.position.y=0;g.userData.body.position.y=0.9;g.add(h)}
 return g}
// 성
const castle=new THREE.Group();castle.position.set(WS/2,0,WS/2);scene.add(castle);
{const st=M(0x2a1c26),st2=M(0x3a2834),red=M(0xff2040,0xff2040);
 castle.add(mesh(G_.box,st,0,3,0,16,6,16));
 castle.add(mesh(G_.box,st2,0,9,0,7,12,7));
 for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){castle.add(mesh(new THREE.CylinderGeometry(2.2,2.6,11,10),st,sx*8.5,5.5,sz*8.5));castle.add(mesh(G_.cone,M(0x701020),sx*8.5,12.5,sz*8.5,5.2,4.5,5.2))}
 castle.add(mesh(G_.cone,M(0x701020),0,17,0,8.5,6,8.5));
 for(let i=0;i<6;i++)castle.add(mesh(G_.box,red,Math.sin(i)*2.4,9+((i%3)*2.6),3.6,0.6,1.2,0.2));
 castle.add(mesh(G_.box,M(0x10080c),0,2,8.1,4,4,0.3));
 const L=new THREE.PointLight(0xff2040,3,45);L.position.set(0,12,0);castle.add(L);
 const lb=label("마왕성","#ff8aa0",10);lb.position.set(0,24,0);castle.add(lb)}
// 거점 성
const campG=[];
for(const c of C.REGIONS){const g=new THREE.Group();g.position.set(c.x*S,0,c.y*S);scene.add(g);
 for(let i=0;i<10;i++){const a=i*Math.PI*2/10;g.add(mesh(G_.box,M(0x4a4a56),Math.cos(a)*10,2.2,Math.sin(a)*10,1.2,4.4,1.2));if(i%2===0)g.add(mesh(G_.box,M(0x3a3a46),Math.cos(a+0.31)*10,1,Math.sin(a+0.31)*10,3.2,2,0.8))}
 g.add(mesh(new THREE.CylinderGeometry(1.1,1.4,2,8),M(0x3a3a46),0,1,0));
 const fl=mesh(G_.sph,M(0xff9020,0xff7010),0,3,0,1.4,2,1.4);fl.visible=false;g.add(fl);
 const L=new THREE.PointLight(0xffa040,0,36);L.position.set(0,5,0);g.add(L);
 const lb=label(c.n,"#ffb0a0",7);lb.position.set(0,9,0);g.add(lb);
 campG.push({g:g,fl:fl,L:L,lb:lb,c:c,lit:false})}
// 시작 화로
{const g=new THREE.Group();g.position.set(40,0,160);scene.add(g);g.add(mesh(new THREE.CylinderGeometry(1.2,1.6,2.4,8),M(0x4a3a2a),0,1.2,0));g.add(mesh(G_.sph,M(0xff9020,0xff7010),0,3,0,1.5,2.2,1.5));
 const L=new THREE.PointLight(0xffa040,2.5,30);L.position.set(0,5,0);g.add(L);const lb=label("성화 가장자리","#ffd9a0",7);lb.position.set(0,8,0);g.add(lb)}
const heroLight=new THREE.PointLight(0xffd9a0,3.2,34);scene.add(heroLight);
const lampLights=[];
// 상태
let G=null,screen="select",heroMesh=null,keys={},msgT=0,lastMsg="";
const eMesh=new Map(),tMesh=new Map(),fMesh=new Map();
function clearAll(){for(const m of eMesh.values())scene.remove(m);for(const m of tMesh.values())scene.remove(m);for(const m of fMesh.values())scene.remove(m);eMesh.clear();tMesh.clear();fMesh.clear();
 if(heroMesh)scene.remove(heroMesh);for(const l of lampLights)scene.remove(l);lampLights.length=0;for(const c of campG){c.lit=false;c.fl.visible=false;c.L.intensity=0}}
function start(i){clearAll();G=C.newG(Date.now()%100000,C.HEROES[i].id);heroMesh=makeHero(C.HEROES[i].id);scene.add(heroMesh);screen="play";lastMsg="";G.msg="성 5곳을 점령하고 마왕성으로!";
 document.getElementById("sel").style.display="none";document.getElementById("end").style.display="none";camera.position.set(G.px*S,24,G.py*S+19)}
// DOM
const sel=document.getElementById("sel");
sel.innerHTML="<h2>영웅을 고르세요</h2><div id='cards'></div>";
const cards=document.getElementById("cards");
