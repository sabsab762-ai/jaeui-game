 if(o.horns){for(const s of [-1,1]){const h=mesh(G_.cone,M(0xddd0b0),s*0.25,2.5,0,0.3,0.7,0.3);h.rotation.z=-s*0.35;b.add(h)}}
 if(o.ears){for(const s of [-1,1]){const h=mesh(G_.cone,M(o.skin),s*0.45,2.1,0,0.25,0.8,0.25);h.rotation.z=-s*1.3;b.add(h)}}
 if(o.wings){for(const s of [-1,1]){const w=mesh(G_.cone,M(o.wings),s*0.8,1.6,-0.4,0.15,2.2,1.6);w.rotation.z=-s*0.9;w.rotation.y=s*0.4;b.add(w)}}
 if(o.crown){for(let i=0;i<5;i++){const a=i*Math.PI*2/5;b.add(mesh(G_.cone,M(0xffc030,0x553300),Math.cos(a)*0.3,2.55,Math.sin(a)*0.3,0.14,0.45,0.14))}}
 const w=o.weapon;
 if(w==="sword"){const bl=mesh(G_.box,M(0xd8d8e8),0.7,1.5,0.55,0.08,0.12,1.5);b.add(bl);b.add(mesh(G_.box,M(0x553322),0.7,1.5,-0.1,0.12,0.12,0.4))}
 else if(w==="spear"){b.add(mesh(G_.box,M(0x6b4a2a),0.7,1.5,0.4,0.09,0.09,3.4));b.add(mesh(G_.cone,M(0xd8d8e8),0.7,1.5,2.2,0.2,0.5,0.2)).rotation.x=Math.PI/2}
 else if(w==="axe"){b.add(mesh(G_.box,M(0x6b4a2a),0.7,1.4,0.3,0.1,1.9,0.1));b.add(mesh(G_.box,M(0xbfc0c8),0.7,2.2,0.3,0.1,0.8,0.7))}
 else if(w==="bow"){const bw=mesh(G_.limb,M(0x6b4a2a),0.7,1.3,0.4,1.2,2.2,1.2);bw.rotation.x=Math.PI/2;bw.rotation.y=0;b.add(bw)}
 else if(w==="staff"){b.add(mesh(G_.box,M(0x6b4a2a),0.7,1.5,0.3,0.1,3.2,0.1));b.add(mesh(G_.sph,M(o.glow||0x88ccff,o.glow||0x88ccff),0.7,3.2,0.3,0.5,0.5,0.5))}
 else if(w==="club"){b.add(mesh(G_.box,M(0x6b4a2a),0.7,1.4,0.4,0.14,1.6,0.14));b.add(mesh(G_.sph,M(0x5a4a3a),0.7,2.3,0.4,0.6,0.7,0.6))}
 if(o.shield)b.add(mesh(G_.box,M(o.shield),-0.8,1.3,0.2,0.1,0.9,0.7));
 if(o.lantern){const l=mesh(G_.sph,M(0xffb040,0xffa020),-0.8,0.9,0.3,0.3,0.3,0.3);b.add(l)}
 if(o.cape){const c=mesh(G_.box,M(o.cape),0,1.2,-0.45,0.9,1.6,0.08);b.add(c)}
 g.scale.setScalar(o.scale||1);return g}
function quad(o){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;
 b.add(mesh(G_.box,M(o.c),0,0.9,0,0.8,0.8,1.8));b.add(mesh(G_.head,M(o.c),0,1.2,1.1,0.9,0.8,1));
 for(const sx of [-1,1])for(const sz of [-0.6,0.6])b.add(mesh(G_.limb,M(o.c),sx*0.3,0.4,sz,1,0.8,1));
 for(const s of [-1,1])b.add(mesh(G_.sph,M(0xffe080,0xffe080),s*0.18,1.35,1.55,0.12,0.1,0.1));
 g.scale.setScalar(o.scale||1);return g}
function mage(o){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;
 b.add(mesh(G_.cone,M(o.c),0,1.2,0,1.4,2.4,1.4));b.add(mesh(G_.head,M(0x221a2e),0,2.4,0,0.9,0.9,0.9));
 for(const s of [-1,1])b.add(mesh(G_.sph,M(0xff40ff,0xff40ff),s*0.15,2.45,0.3,0.12,0.1,0.1));g.scale.setScalar(o.scale||1);return g}
const HC={teo:{cloth:0x5a4a3a,skin:0xe8c28a,weapon:"sword",lantern:1,cape:0x33261a},erin:{cloth:0xe8e8f0,skin:0xf0d0b0,weapon:"sword",shield:0xc9a227,cape:0xddddee},
 lars:{cloth:0x3a4a6a,skin:0xd8b890,weapon:"staff",glow:0xa0e0ff},balder:{cloth:0x7a2a2a,skin:0xe0b090,weapon:"axe",scale:1.15},
 serena:{cloth:0x2a6a3a,skin:0xf0dcc0,weapon:"bow",ears:1,cape:0x1d4a2a},kail:{cloth:0x5a6a8a,skin:0xe0c0a0,weapon:"spear",shield:0x7a7a8a}};
function makeHero(id){const o=Object.assign({},HC[id]||HC.teo);const g=humanoid(o);g.scale.multiplyScalar(1.7);
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.1,1.3,32),new THREE.MeshBasicMaterial({color:0xffcf7a,transparent:true,opacity:0.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=0.1;g.add(ring);return g}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
const DEMC=[0xa02030,0xb08020,0x2a8a5a,0xc04010,0x4a4a7a,0x7a5a2a,0xc040a0];
function makeEnemy(e){let g;
 if(e.lord){g=humanoid({cloth:0x3a0a14,skin:0x7a1a2a,horns:1,wings:0x1a0510,crown:1,eye:0xff2020,weapon:"sword",scale:3.4,cape:0x200008})}
 else if(e.demon){const i=Math.max(0,C.DEMONS.findIndex(d=>d.n===e.n));g=humanoid({cloth:DEMC[i%7],skin:0x5a3a5a,horns:1,wings:0x20102a,eye:0xff6020,weapon:i%2?"axe":"sword",scale:2.1})}
 else if(e.boss){g=humanoid({cloth:0x5a3a2a,skin:0x6a8a5a,horns:1,eye:0xff4020,weapon:"club",scale:2.0})}
 else if(e.t==="gob")g=humanoid({cloth:0x6a5a2a,skin:0x6a9a3a,ears:1,eye:0xffee40,weapon:"club",scale:0.8});
 else if(e.t==="wolf")g=quad({c:0x8aa0b0,scale:1.0});
 else if(e.t==="skel")g=humanoid({cloth:0xcfcab8,skin:0xe8e4d0,eye:0x40ffd0,weapon:"sword",scale:1.0});
