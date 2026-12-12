import * as THREE from "three";
function balance(C0){
 const C=Object.assign({},C0);
 const DEM=[
  {n:"오만의 루시펠",hp:430,dmg:18,spd:68,rng:75},
  {n:"탐욕의 마몬",hp:380,dmg:15,spd:72,rng:70,xp:90},
  {n:"질투의 레비아",hp:330,dmg:16,spd:105,rng:65},
  {n:"분노의 사마엘",hp:360,dmg:24,spd:70,rng:70},
  {n:"나태의 벨페고",hp:520,dmg:14,spd:40,rng:75},
  {n:"폭식의 베엘제",hp:600,dmg:16,spd:55,rng:80},
  {n:"환락의 아스모",hp:320,dmg:14,spd:75,rng:150}];
 C.DEMONS=DEM;
 C.newG=(s,h)=>{const G=C0.newG(s,h);
  G.enemies=G.enemies.filter(e=>!e.guard);
  for(let i=0;i<7;i++){const d=DEM[i],a=i*Math.PI*2/7-Math.PI/2,x=C0.CENTER+Math.cos(a)*300,y=C0.CENTER+Math.sin(a)*300;
   G.enemies.push({t:"boss",n:d.n,x:x,y:y,hx:x,hy:y,hp:d.hp,mhp:d.hp,dmg:d.dmg,spd:d.spd,cd:0,xp:d.xp||70,rng:d.rng,boss:true,stun:0,camp:-1,guard:true,demon:true})}
  for(const e of G.enemies){
   if(e.lord){e.hp=3500;e.mhp=3500;e.dmg=30;continue}
   if(e.guard)continue;
   const sc=0.65+0.13*e.camp;e.hp*=sc*0.9;e.mhp=e.hp;e.dmg*=sc*0.7}
  G.hp+=30;G.mhp+=30;G.oil=14;
  for(let i=0;i<2;i++)G.troops.push({k:"gih",n:"수행 병사",hp:70,mhp:70,dmg:8,rate:0.8,spd:150,rng:60,x:G.px+20*i,y:G.py,cd:0,col:"#c9a227"});
  return G};
 C.step=(G,dt,mx,my)=>{
  const lord=G.enemies.find(e=>e.lord);
  if(lord&&!G.camps.every(c=>c.lit)){lord.hp=lord.mhp;lord.ward=true}else if(lord)lord.ward=false;
  C0.step(G,dt,mx,my)};
 return C}
const C=balance(((function makeCore2(){
const WW=3200,WH=3200,CENTER=1600;
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const HEROES=[
{id:"teo",n:"테오",job:"등불꾼 검사",hp:130,dmg:12,rate:0.5,spd:150,rng:85,q:{n:"어둠 가르기",cd:4,type:"strike"},w:{n:"그림자 질주",cd:9,type:"dash"},e:{n:"재의 각성",p:"lifesteal"},r:{n:"검신 강림",cd:60,type:"transform"}},
{id:"erin",n:"에린",job:"규칙의 성기사",hp:145,dmg:10,rate:0.55,spd:140,rng:80,q:{n:"심판의 일격",cd:5,type:"strike"},w:{n:"광역 치유",cd:12,type:"heal"},e:{n:"장부의 축복",p:"armor"},r:{n:"성불의 심판",cd:60,type:"nova"}},
{id:"lars",n:"라르스",job:"병 속의 주술사",hp:115,dmg:11,rate:0.6,spd:140,rng:95,q:{n:"병 속 날씨",cd:4,type:"bolt"},w:{n:"죽은 자의 부름",cd:15,type:"summon"},e:{n:"바람 소리 듣기",p:"evade"},r:{n:"폭풍의 소용돌이",cd:60,type:"storm"}},
{id:"balder",n:"발데르",job:"광전사",hp:160,dmg:14,rate:0.62,spd:145,rng:80,q:{n:"전투의 함성",cd:8,type:"warcry"},w:{n:"도약 강타",cd:10,type:"dash"},e:{n:"분노",p:"rage"},r:{n:"광기의 소용돌이",cd:60,type:"whirl"}},
{id:"serena",n:"세레나",job:"전설의 사수",hp:110,dmg:13,rate:0.42,spd:155,rng:200,q:{n:"관통의 화살",cd:3,type:"bolt"},w:{n:"덫 설치",cd:10,type:"stun"},e:{n:"매의 눈",p:"crit"},r:{n:"화살비",cd:60,type:"rain"}},
{id:"kail",n:"카일",job:"창기사",hp:150,dmg:12,rate:0.55,spd:145,rng:100,q:{n:"회전 창격",cd:5,type:"shock"},w:{n:"돌진 방패",cd:11,type:"dash"},e:{n:"용의 심장",p:"thorns"},r:{n:"불꽃의 진격",cd:60,type:"storm"}}];
const TROOPS={gih:{n:"북풍 기마병",hp:90,dmg:14,rate:0.7,spd:170,rng:60,cost:8,col:"#c9a227"},chang:{n:"철벽 창병",hp:130,dmg:10,rate:0.8,spd:110,rng:70,cost:6,col:"#9aa"},gung:{n:"불꽃 궁병",hp:70,dmg:11,rate:0.75,spd:110,rng:170,cost:7,col:"#d96"},sik:{n:"성직자",hp:80,dmg:5,rate:0.9,spd:120,rng:140,cost:8,col:"#8cf"},geurim:{n:"그림자 척후병",hp:60,dmg:20,rate:0.5,spd:190,rng:55,cost:9,col:"#a6f"}};
const REGIONS=[
{id:0,n:"북풍 초원",x:600,y:600,troop:"gih",boss:{n:"서리 늑대 왕",hp:220,dmg:14,spd:75,rng:70},m:{gob:4,wolf:3}},
{id:1,n:"철광 산기슭",x:2600,y:600,troop:"chang",boss:{n:"돌골렘",hp:300,dmg:16,spd:40,rng:70},m:{orc:4,skel:3}},
{id:2,n:"재의 숲",x:600,y:2600,troop:"geurim",boss:{n:"그림자 군주",hp:260,dmg:15,spd:90,rng:60},m:{shadow:4,gob:3}},
{id:3,n:"봉화 곶",x:2600,y:2600,troop:"gung",boss:{n:"재의 하피",hp:240,dmg:13,spd:110,rng:60},m:{wolf:4,skel:3}},
{id:4,n:"은빛 수도원",x:600,y:1600,troop:"sik",boss:{n:"타락한 수도사",hp:280,dmg:15,spd:70,rng:70},m:{skel:5,shadow:2}}];
const MT={gob:{n:"고블린",hp:20,dmg:5,spd:62,xp:5,col:"#6a8f3a",sz:9},wolf:{n:"서리 늑대",hp:26,dmg:7,spd:95,xp:6,col:"#7ab",sz:10},skel:{n:"스켈레톤",hp:32,dmg:8,spd:50,xp:6,col:"#d8d4c4",sz:10},orc:{n:"오크",hp:58,dmg:12,spd:54,xp:9,col:"#4d6b3a",sz:13},shadow:{n:"그림자",hp:38,dmg:10,spd:70,xp:9,col:"#6a4a9a",sz:11}};
const UP=[{id:"atk",n:"검 갈기",d:"공격력 +20%"},{id:"rate",n:"숨 고르기",d:"공속 +12%"},{id:"spd",n:"가벼운 발",d:"이속 +10%"},{id:"hp",n:"굳은살",d:"최대 체력 +30, 회복"},{id:"oil",n:"전리품 수색",d:"처치 기름 +1"},{id:"lamp",n:"심지 개량",d:"등불 빛 +15%"}];
function newG(seed,heroId){
 const r=mul(seed||1);const H=HEROES.find(h=>h.id===heroId)||HEROES[0];
