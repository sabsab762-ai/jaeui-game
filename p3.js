  if(G.oil<c.cost){G.msg="기름이 모자라 ("+c.cost+")";return false}
  G.oil-=c.cost;c.lit=true;G.lamps.push({x:c.x,y:c.y,r:230*(1+G.lampB)});G.msg=c.n+" 점령! 해금: "+TROOPS[c.troop].n;return true}
 return false}
function levelUp(G){if(G.lvl>=18){G.xp=0;return}G.lvl++;G.xp-=G.need;G.need=Math.round(G.need*1.18);G.mhp+=6;const o=UP.slice(),p=[];for(let i=0;i<3;i++)p.push(o.splice(Math.floor(G.r()*o.length),1)[0]);G.pick=p}
function choose(G,i){if(!G.pick)return;const u=G.pick[i];if(!u)return;
 if(u.id==="atk")G.dmg*=1.2;else if(u.id==="rate")G.rate/=1.12;else if(u.id==="spd")G.spd*=1.1;else if(u.id==="hp"){G.mhp+=30;G.hp=Math.min(G.mhp,G.hp+40)}else if(u.id==="oil")G.oilB+=1;else if(u.id==="lamp")G.lampB+=0.15;
 G.pick=null;if(G.xp>=G.need&&G.lvl<18)levelUp(G)}
function step(G,dt,mx,my){
 if(G.over||G.won||G.pick)return;
 G.t+=dt;if(mx||my)G.face=Math.atan2(my,mx);
 for(const k in G.cds)if(G.cds[k]>0)G.cds[k]-=dt;
 for(const f of G.fx)f.t-=dt;G.fx=G.fx.filter(f=>f.t>0);
 const tf=G.ult>0&&G.hero.r.type==="transform";
 if(G.ult>0){G.ult-=dt;if(G.stormDmg){const k=Math.floor(G.t*4);if(k!==G.lastStorm){G.lastStorm=k;aoe(G,G.px,G.py,220,G.stormDmg)}}if(G.ult<=0)G.stormDmg=0}
 const m=G.dead?0:Math.hypot(mx,my);if(m>0){const s=G.spd*(tf?1.3:1);G.px+=mx/m*s*dt;G.py+=my/m*s*dt}
 G.px=Math.max(10,Math.min(WW-10,G.px));G.py=Math.max(10,Math.min(WH-10,G.py));
 if(lightAt(G,G.px,G.py))G.hp=Math.min(G.mhp,G.hp+3*dt);
 G.inc+=dt*G.camps.filter(c=>c.lit).length;if(G.inc>=8){G.oil+=Math.floor(G.inc/8);G.inc%=8}
 // 방어 시스템: 점령한 성·본거지 등불은 화살을 쏘고, 마왕성은 어둠의 화살을 쏜다
 G.twCd-=dt;
 if(G.twCd<=0){G.twCd=0.8;
  for(const l of G.lamps){let t=null,bd=340;for(const e of G.enemies){if(!targetable(G,e))continue;const d=Math.hypot(e.x-l.x,e.y-l.y);if(d<bd){bd=d;t=e}}
   if(t){t.hp-=6+G.lvl;G.fx.push({t:0.25,x:t.x,y:t.y,r:0,c:"#ffd27a",shot:1,fx:l.x,fy:l.y})}}
  const dp=Math.hypot(G.px-CENTER,G.py-CENTER);
  if(dp<320){G.hp-=8;G.fx.push({t:0.25,x:G.px,y:G.py,r:0,c:"#ff3060",shot:1,fx:CENTER,fy:CENTER})}}
 for(const u of G.troops){
  if(u.life!==undefined&&u.life!==null)u.life-=dt;
  u.cd-=dt;let tgt=null,bd=1e9;
  for(const e of G.enemies){if(!targetable(G,e))continue;const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<bd){bd=d;tgt=e}}
  if(u.heal&&G.hp<G.mhp&&Math.hypot(G.px-u.x,G.py-u.y)<160&&u.cd<=0){u.cd=1.5;G.hp=Math.min(G.mhp,G.hp+6)}
  else if(tgt&&bd<u.rng+10){if(u.cd<=0){u.cd=u.rate;tgt.hp-=u.dmg}}
  else if(tgt&&bd<400&&Math.hypot(tgt.x-G.px,tgt.y-G.py)<260){u.x+=(tgt.x-u.x)/bd*u.spd*dt;u.y+=(tgt.y-u.y)/bd*u.spd*dt}
  else{const d=Math.hypot(G.px-u.x,G.py-u.y);if(d>90){u.x+=(G.px-u.x)/d*u.spd*dt;u.y+=(G.py-u.y)/d*u.spd*dt}}
 }
 G.troops=G.troops.filter(u=>u.hp>0&&!(u.life!==undefined&&u.life<=0));
 for(const e of G.enemies){
  if(e.stun>0){e.stun-=dt;continue}
  e.cd-=dt;let tgt=null,td=1e9;
  for(const u of G.troops){const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<td){td=d;tgt=u}}
  const dp=G.dead?1e9:Math.hypot(G.px-e.x,G.py-e.y);if(dp<td){td=dp;tgt=null}
  const isP=tgt===null;
  if(td<280){const tx=isP?G.px:tgt.x,ty=isP?G.py:tgt.y;
   if(td>e.rng){if(td>18){e.x+=(tx-e.x)/td*e.spd*dt;e.y+=(ty-e.y)/td*e.spd*dt}}
   else if(e.cd<=0){e.cd=0.9;if(isP){if(!(G.hero.e.p==="evade"&&G.r()<0.2))G.hp-=e.dmg*(G.hero.e.p==="armor"?0.7:1);if(G.hero.e.p==="thorns")e.hp-=e.dmg*0.3}else tgt.hp-=e.dmg}}
  else{const hx=e.raid?G.lamps[G.lamps.length-1].x:e.hx,hy=e.raid?G.lamps[G.lamps.length-1].y:e.hy;const hd=Math.hypot(hx-e.x,hy-e.y);if(hd>6){e.x+=(hx-e.x)/hd*e.spd*0.5*dt;e.y+=(hy-e.y)/hd*e.spd*0.5*dt}}
 }
 G.atkCd-=dt;
 if(G.atkCd<=0&&!G.dead){const t=nearestE(G,G.px,G.py,G.rng);
  if(t){G.atkCd=G.rate*(tf?0.6:1);let v=G.dmg*(tf?2:1);const p=G.hero.e.p;
   if(p==="crit"&&G.r()<0.2)v*=2;if(p==="rage"&&G.hp<G.mhp*0.5)v*=1.3;if(G.ult>0&&G.hero.r.type==="whirl")v*=1.5;
   t.hp-=v;G.fx.push({t:0.15,x:t.x,y:t.y,r:0,c:"#fff",shot:1,fx:G.px,fy:G.py});
   if(p==="lifesteal")G.hp=Math.min(G.mhp,G.hp+v*0.15)}}
 const alive=[];for(const e of G.enemies){if(e.hp>0)alive.push(e);else{G.kills++;G.xp+=e.xp;G.oil+=(e.boss?4:1)+G.oilB;if(e.lord)G.won=true}}
 G.enemies=alive;
 if(G.xp>=G.need&&!G.pick&&G.lvl<18)levelUp(G);
 G.waveT-=dt;
 if(G.waveT<=0){G.waveT=45;const n=2+Math.floor(G.t/90);for(let i=0;i<n;i++){const a=G.r()*6.283;G.enemies.push({t:"shadow",n:"침공 마족",x:CENTER+Math.cos(a)*120,y:CENTER+Math.sin(a)*120,hx:CENTER,hy:CENTER,hp:30,mhp:30,dmg:8,spd:60,cd:0,xp:6,rng:50,boss:false,stun:0,camp:-1,raid:true})}}
