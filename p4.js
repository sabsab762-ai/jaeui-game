 if(G.hp<=0&&!G.dead){G.hp=0;G.dead=true;G.deaths=(G.deaths||0)+1;G.respawn=5+G.lvl*2;G.msg="쓰러졌다! "+G.respawn+"초 뒤 부활"}
 if(G.dead){G.respawn-=dt;G.px=200;G.py=CENTER;if(G.respawn<=0){G.dead=false;G.hp=G.mhp;G.msg="부활했다!";G.cds.q=0;G.cds.w=0}}
}
return {newG,step,useSkill,recruit,capture,choose,lightAt,HEROES,TROOPS,REGIONS,MT,UP,WW,WH,CENTER,nearestE,targetable};
}))());


const S=0.1;
const THREE_=THREE;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x05040a);scene.fog=new THREE.FogExp2(0x0a0912,0.006);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,0.5,500);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);
document.getElementById("gl").appendChild(renderer.domElement);
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
scene.add(new THREE.AmbientLight(0x9098d0,1.5));
const moon=new THREE.DirectionalLight(0xaabbff,1.1);moon.position.set(-30,60,20);scene.add(moon);
function rng(seed){let a=seed;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const WS=C.WW*S;
// 지형
const gg=new THREE.PlaneGeometry(WS,WS,80,80);gg.rotateX(-Math.PI/2);gg.translate(WS/2,0,WS/2);
{const pos=gg.attributes.position,col=new Float32Array(pos.count*3),r=rng(5);
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);const n=0.5+0.5*Math.sin(x*0.21)*Math.cos(z*0.17)+(r()-0.5)*0.25;const dc=Math.hypot(x-WS/2,z-WS/2);
  let R=0.16+0.07*n,Gc=0.26+0.09*n,B=0.15+0.04*n;
  if(dc<28){const k=Math.max(0,1-dc/28);R=R*(1-k)+0.22*k;Gc=Gc*(1-k)+0.08*k;B=B*(1-k)+0.10*k}
  col[i*3]=R;col[i*3+1]=Gc;col[i*3+2]=B}
 gg.setAttribute("color",new THREE.BufferAttribute(col,3))}
scene.add(new THREE.Mesh(gg,new THREE.MeshLambertMaterial({vertexColors:true})));
// 나무·바위
const keepOut=[[40,160],[160,160]];for(const c of C.REGIONS)keepOut.push([c.x*S,c.y*S]);
function free(x,z){for(const k of keepOut){if(Math.hypot(x-k[0],z-k[1])<(k[0]===160&&k[1]===160?34:18))return false}return true}
{const r=rng(11),N=700,cone=new THREE.ConeGeometry(1.3,4.5,6),mat=new THREE.MeshLambertMaterial({color:0x1d3a22});
 const im=new THREE.InstancedMesh(cone,mat,N),m4=new THREE.Matrix4();let n=0;
 while(n<N){const x=r()*WS,z=r()*WS;if(!free(x,z))continue;const sc=0.7+r()*1.1;m4.compose(new THREE.Vector3(x,2.2*sc,z),new THREE.Quaternion(),new THREE.Vector3(sc,sc,sc));im.setMatrixAt(n++,m4)}
 scene.add(im);
 const rk=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x3a3a44}),160);n=0;
 while(n<160){const x=r()*WS,z=r()*WS;if(!free(x,z))continue;const sc=0.6+r()*1.8;m4.compose(new THREE.Vector3(x,sc*0.5,z),new THREE.Quaternion(),new THREE.Vector3(sc,sc*0.7,sc));rk.setMatrixAt(n++,m4)}
 scene.add(rk)}
// 라벨·막대
function label(text,color,w){const c=document.createElement("canvas");c.width=512;c.height=96;const x=c.getContext("2d");x.font="bold 44px sans-serif";x.textAlign="center";x.fillStyle="rgba(0,0,0,.55)";x.fillRect(0,18,512,60);x.fillStyle=color||"#ffd9a0";x.fillText(text,256,64);
 const t=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));sp.scale.set(w||12,(w||12)*0.19,1);return sp}
const matCache={};function M(c,e){const k=c+"|"+(e||0);if(!matCache[k])matCache[k]=new THREE.MeshLambertMaterial({color:c,emissive:e||0x000000});return matCache[k]}
const G_={cyl:new THREE.CylinderGeometry(0.5,0.6,1.4,8),head:new THREE.SphereGeometry(0.4,10,8),limb:new THREE.CylinderGeometry(0.14,0.14,1,6),box:new THREE.BoxGeometry(1,1,1),cone:new THREE.ConeGeometry(0.5,1,6),sph:new THREE.SphereGeometry(0.5,10,8)};
function mesh(g,m,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(sx)o.scale.set(sx,sy||sx,sz||sx);return o}
function humanoid(o){
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;
 b.add(mesh(G_.cyl,M(o.cloth),0,1.1,0));
 b.add(mesh(G_.head,M(o.skin),0,2.05,0));
 for(const s of [-1,1]){b.add(mesh(G_.limb,M(o.cloth),s*0.2,0.35,0,1,0.7,1));const a=mesh(G_.limb,M(o.skin),s*0.65,1.2,0,1,0.9,1);a.rotation.z=s*0.2;b.add(a)}
 if(o.eye){for(const s of [-1,1])b.add(mesh(G_.sph,M(o.eye,o.eye),s*0.15,2.1,0.33,0.18,0.12,0.12))}
