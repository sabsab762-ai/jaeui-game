 const G={r:r,hero:H,t:0,px:200,py:CENTER,face:0,hp:H.hp,mhp:H.hp,dmg:H.dmg,rate:H.rate,spd:H.spd,rng:H.rng,lvl:1,xp:0,need:20,oil:12,oilB:0,lampB:0,pick:null,over:false,won:false,kills:0,inc:0,msg:"",cds:{q:0,w:0,r:0},ult:0,fx:[],troops:[],enemies:[],camps:[],lamps:[{x:200,y:CENTER,r:240}],waveT:45,atkCd:0,guards:4,twCd:0};
 for(const R of REGIONS){
  G.camps.push({id:R.id,n:R.n,x:R.x,y:R.y,lit:false,troop:R.troop,cost:6+R.id*2});
  const add=(t,c)=>{for(let k=0;k<c;k++){const a=r()*6.283,d=30+r()*90,m=MT[t];G.enemies.push({t:t,x:R.x+Math.cos(a)*d,y:R.y+Math.sin(a)*d,hx:R.x,hy:R.y,hp:m.hp,mhp:m.hp,dmg:m.dmg,spd:m.spd,camp:R.id,cd:0,xp:m.xp,rng:50,boss:false,stun:0})}};
  for(const t in R.m)add(t,R.m[t]);
  const b=R.boss;G.enemies.push({t:"boss",n:b.n,x:R.x,y:R.y-70,hx:R.x,hy:R.y-70,hp:b.hp,mhp:b.hp,dmg:b.dmg,spd:b.spd,camp:R.id,cd:0,xp:40,rng:b.rng,boss:true,stun:0});
 }
 for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4,x=CENTER+Math.cos(a)*260,y=CENTER+Math.sin(a)*260;G.enemies.push({t:"boss",n:"마왕성 위병",x:x,y:y,hx:x,hy:y,hp:160,mhp:160,dmg:14,spd:70,cd:0,xp:60,rng:65,boss:true,stun:0,camp:-1,guard:true})}
 G.enemies.push({t:"boss",n:"마왕 발두르크",x:CENTER,y:CENTER,hx:CENTER,hy:CENTER,hp:1400,mhp:1400,dmg:26,spd:60,cd:0,xp:200,rng:75,boss:true,stun:0,camp:-1,lord:true});
 return G}
function lightAt(G,x,y){for(const l of G.lamps){if(Math.hypot(x-l.x,y-l.y)<l.r)return true}return false}
function targetable(G,e){return !(e.lord&&G.enemies.some(o=>o.guard))}
function nearestE(G,x,y,R){let b=null,bd=R||1e9;for(const e of G.enemies){if(!targetable(G,e))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b}
function aoe(G,x,y,rad,v){let n=0;for(const e of G.enemies){if(!targetable(G,e))continue;if(Math.hypot(e.x-x,e.y-y)<rad){e.hp-=v;n++}}G.fx.push({t:0.4,x:x,y:y,r:rad,c:"#ffd27a"});return n}
function useSkill(G,slot,ax,ay){
 if(G.over||G.won||G.pick||G.dead)return false;const sk=G.hero[slot];if(!sk||!sk.cd)return false;
 if(G.cds[slot]>0)return false;if(slot==="r"&&G.lvl<5)return false;
 const AX=(ax===undefined?G.px:ax),AY=(ay===undefined?G.py:ay);
 const pw=1+G.lvl*0.12,ty=sk.type;let ok=true;
 if(ty==="strike"){aoe(G,AX,AY,95,G.dmg*2.2*pw)}
 else if(ty==="bolt"){const t=nearestE(G,AX,AY,400);if(t){t.hp-=G.dmg*3*pw;aoe(G,t.x,t.y,60,G.dmg*pw);G.fx.push({t:0.2,x:t.x,y:t.y,r:60,c:"#8cf",shot:1,fx:G.px,fy:G.py})}else ok=false}
 else if(ty==="shock")aoe(G,G.px,G.py,150,G.dmg*1.8*pw);
 else if(ty==="dash"){const t=nearestE(G,AX,AY,300);if(t){G.px=t.x;G.py=t.y;aoe(G,G.px,G.py,110,G.dmg*1.6*pw)}else{const d=Math.hypot(AX-G.px,AY-G.py)||1,st=Math.min(d,170);G.px+=(AX-G.px)/d*st;G.py+=(AY-G.py)/d*st;aoe(G,G.px,G.py,100,G.dmg*pw)}}
 else if(ty==="heal"){G.hp=Math.min(G.mhp,G.hp+40*pw);for(const u of G.troops)u.hp=Math.min(u.mhp,u.hp+25*pw);G.fx.push({t:0.6,x:G.px,y:G.py,r:130,c:"#7f7"})}
 else if(ty==="stun"){const t=nearestE(G,AX,AY,250);if(t){t.stun=2.5;t.hp-=G.dmg*pw;G.fx.push({t:0.3,x:t.x,y:t.y,r:60,c:"#ff0",shot:1,fx:G.px,fy:G.py})}else ok=false}
 else if(ty==="summon"){for(let i=0;i<2;i++)G.troops.push({k:"sum",n:"불멸의 귀인",hp:40,mhp:40,dmg:8,rate:0.7,spd:130,rng:60,x:G.px+G.r()*40,y:G.py+G.r()*40,cd:0,life:20,col:"#adf"})}
 else if(ty==="warcry"){G.hp=Math.min(G.mhp,G.hp+20);for(const e of G.enemies){if(Math.hypot(e.x-G.px,e.y-G.py)<200)e.stun=Math.max(e.stun||0,1)}G.fx.push({t:0.5,x:G.px,y:G.py,r:200,c:"#fa4"})}
 else if(ty==="transform")G.ult=8;
 else if(ty==="nova"){aoe(G,G.px,G.py,380,G.dmg*5*pw);G.hp=Math.min(G.mhp,G.hp+50)}
 else if(ty==="storm"){G.ult=6;G.stormDmg=G.dmg*1.5*pw}
 else if(ty==="whirl"){G.ult=7;G.stormDmg=G.dmg*1.2*pw}
 else if(ty==="rain"){G.ult=6;G.stormDmg=G.dmg*1.1*pw}
 if(ok)G.cds[slot]=sk.cd;return ok}
function recruit(G,id){const c=G.camps.find(k=>k.id===id);if(!c||!c.lit)return false;if(G.troops.length>=8){G.msg="병력은 최대 8명";return false}
 const T=TROOPS[c.troop];if(G.oil<T.cost){G.msg="기름이 모자라 ("+T.cost+")";return false}
 G.oil-=T.cost;G.troops.push({k:c.troop,n:T.n,hp:T.hp,mhp:T.hp,dmg:T.dmg,rate:T.rate,spd:T.spd,rng:T.rng,x:c.x,y:c.y,cd:0,col:T.col,heal:c.troop==="sik"});return true}
function capture(G){if(G.over||G.won||G.pick)return false;
 for(const c of G.camps){if(c.lit||Math.hypot(G.px-c.x,G.py-c.y)>150)continue;
  if(G.enemies.some(e=>e.camp===c.id)){G.msg="적이 아직 남아 있어";return false}
