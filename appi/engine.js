// Laskentamoottori: syntymäaika -> Human Design -kartta
(function(root){
const A=root.Astronomy||(typeof require!=='undefined'&&require('astronomy-engine'));
const WHEEL=[41,19,13,49,30,55,37,63,22,36,25,17,21,51,42,3,27,24,2,23,8,20,16,35,45,12,15,52,39,53,62,56,31,33,7,4,29,59,40,64,47,6,46,18,48,57,32,50,28,44,1,43,14,34,9,5,26,11,10,58,38,54,61,60];
const CENTER={paa:[64,61,63],ajna:[47,24,4,17,11,43],kurkku:[62,23,56,16,20,31,8,33,35,12,45],g:[1,7,13,10,25,15,46,2],sydan:[21,51,26,40],solar:[36,22,37,6,49,55,30],sakraali:[5,14,29,34,27,59,42,3,9],perna:[48,57,44,50,32,28,18],juuri:[53,60,52,54,38,58,19,39,41]};
const GC={};for(const c in CENTER)CENTER[c].forEach(g=>GC[g]=c);
const CHANNELS='64-47 61-24 63-4 17-62 43-23 11-56 16-48 20-57 20-34 10-20 7-31 1-8 13-33 35-36 12-22 21-45 10-34 10-57 25-51 5-15 2-14 29-46 26-44 37-40 34-57 27-50 6-59 42-53 3-60 9-52 18-58 28-38 32-54 19-49 39-55 30-41'.split(' ').map(s=>s.split('-').map(Number));
const BODIES=['Sun','Earth','Node','SNode','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
const mod=x=>((x%360)+360)%360;
function nodeLon(t){const s=A.GeoMoonState(t),r=A.Rotation_EQJ_ECT(t),p=A.RotateVector(r,new A.Vector(s.x,s.y,s.z,t)),v=A.RotateVector(r,new A.Vector(s.vx,s.vy,s.vz,t));return mod(Math.atan2(p.y*v.z-p.z*v.y,p.x*v.z-p.z*v.x)*180/Math.PI)}
function lon(b,t){if(b==='Sun')return A.SunPosition(t).elon;if(b==='Earth')return mod(A.SunPosition(t).elon+180);if(b==='Moon')return A.EclipticGeoMoon(t).lon;if(b==='Node')return nodeLon(t);if(b==='SNode')return mod(nodeLon(t)+180);return A.Ecliptic(A.GeoVector(b,t,true)).elon}
function act(l){const x=mod(l-302),i=Math.floor(x/5.625),a=x-i*5.625,ln=Math.floor(a/.9375),b=a-ln*.9375,c=Math.floor(b/.15625),d=b-c*.15625;return{gate:WHEEL[i],line:ln+1,color:c+1,tone:Math.floor(d/(.15625/6))+1,lon:l}}
const positions=t=>Object.fromEntries(BODIES.map(b=>[b,act(lon(b,t))]));
function tzOffset(ms,tz){const p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(ms)).forEach(x=>p[x.type]=+x.value);return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(ms/1000)*1000}
function toUTC(date,time,tz){const[y,m,d]=date.split('-').map(Number),[h,mi]=time.split(':').map(Number),w=Date.UTC(y,m-1,d,h,mi);let u=w-tzOffset(w,tz);u=w-tzOffset(u,tz);return new Date(u)}
function groups(gates){const defs=CHANNELS.filter(([a,b])=>gates.has(a)&&gates.has(b));let s=[];for(const[a,b]of defs){const x=GC[a],y=GC[b],m=s.filter(z=>z.has(x)||z.has(y));s=s.filter(z=>!m.includes(z));const n=new Set([x,y]);m.forEach(z=>z.forEach(c=>n.add(c)));s.push(n)}return{defs,groups:s}}
function analyse(P,D){
 const pg=new Set(BODIES.map(b=>P[b].gate)),dg=new Set(BODIES.map(b=>D[b].gate)),gates=new Set([...pg,...dg]);
 const{defs,groups:gr}=groups(gates),centers=new Set(gr.flatMap(g=>[...g])),th=gr.find(g=>g.has('kurkku')),motor=!!th&&['sydan','solar','juuri','sakraali'].some(m=>th.has(m));
 const has=c=>centers.has(c);
 const type=!centers.size?'heijastaja':has('sakraali')?(motor?'mg':'generaattori'):motor?'manifestoija':'projektori';
 const auth=type==='heijastaja'?'kuu':has('solar')?'emotionaalinen':has('sakraali')?'sakraalinen':has('perna')?'pernan':has('sydan')?(type==='manifestoija'?'egom':'egop'):has('g')?'itse':'mentaalinen';
 const profile=P.Sun.line+'/'+D.Sun.line;
 const angle=profile==='4/1'?'J':P.Sun.line>=5||(P.Sun.line===4&&D.Sun.line===1)?'L':'R';
 const bridges=gr.length>1?Array.from({length:64},(_,i)=>i+1).filter(g=>!gates.has(g)&&groups(new Set([...gates,g])).groups.length<gr.length):[];
 const arrow=t=>t<=3?'v':'o';
 return{P,D,pg:[...pg],dg:[...dg],gates:[...gates].sort((a,b)=>a-b),channels:defs,centers:[...centers],groups:gr.map(g=>[...g]),type,auth,profile,angle,cross:[P.Sun.gate,P.Earth.gate,D.Sun.gate,D.Earth.gate],bridges,
  vars:{ruoka:[D.Sun.color,arrow(D.Sun.tone)],aisti:D.Sun.tone,ymparisto:[D.Node.color,arrow(D.Node.tone)],motivaatio:[P.Sun.color,arrow(P.Sun.tone)],nakokulma:[P.Node.color,arrow(P.Node.tone)]}}}
function chartAt(utc){const t=A.MakeTime(utc),target=mod(lon('Sun',t)-88),dt=A.SearchSunLongitude(target,t.AddDays(-98),20);const c=analyse(positions(t),positions(dt));c.utc=utc.toISOString();c.design=dt.date.toISOString();return c}
function chart(b){const c=chartAt(toUTC(b.date,b.unknown?'12:00':b.time,b.tz));
 if(b.unknown){const u={};const keys=['type','auth','profile'];const all=[];for(let h=0;h<24;h++)all.push(chartAt(toUTC(b.date,String(h).padStart(2,'0')+':00',b.tz)));all.push(chartAt(toUTC(b.date,'23:59',b.tz)));keys.forEach(k=>{u[k]=[...new Set(all.map(x=>x[k]))]});u.cross=new Set(all.map(x=>x.cross.join()+x.angle)).size>1;u.gates=c.gates.filter(g=>!all.every(x=>x.gates.includes(g)));u.centers=Object.keys(CENTER).filter(k=>!all.every(x=>x.centers.includes(k)===c.centers.includes(k)));u.vars=true;c.unsure=u}
 return c}
function transit(date){return positions(A.MakeTime(date||new Date()))}
// Kahden kartan yhteys
function compare(a,b){const A1=new Set(a.gates),B1=new Set(b.gates),r={sahko:[],yhteys:[],kompromissi:[],hallinta:[]};
 for(const[x,y]of CHANNELS){const ax=A1.has(x),ay=A1.has(y),bx=B1.has(x),by=B1.has(y),af=ax&&ay,bf=bx&&by,id=x+'-'+y;
  if(af&&bf)r.yhteys.push([id]);else if(af||bf){const o=af?[bx,by]:[ax,ay],who=af?'a':'b';(o[0]||o[1]?r.kompromissi:r.hallinta).push([id,who])}else if((ax&&by)||(ay&&bx))r.sahko.push([id])}
 const all=groups(new Set([...A1,...B1]));r.centers=[...new Set(all.groups.flatMap(g=>[...g]))];r.groups=all.groups.length;return r}
const gateAt=(b,ms)=>act(lon(b,A.MakeTime(new Date(ms)))).gate,lonAt=(b,ms)=>lon(b,A.MakeTime(new Date(ms)));
const E={gateAt,lonAt,WHEEL,CENTER,GC,CHANNELS,BODIES,chart,chartAt,transit,compare,toUTC,groups,act};
if(typeof module!=='undefined'&&module.exports)module.exports=E;else root.Engine=E;
})(typeof window!=='undefined'?window:globalThis);
