/* Viisi korttia: esittely, sekoitus, pakka, oma kortti ja sen kääntyminen. Piirto koodilla, kuvat k-*.webp ja bg-*.webp.
   Näyttämö on 392 × 848 ja skaalataan ruutuun. */
window.Kortit=(function(){
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),p=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-x,3),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,ob=x=>1+2.35*Math.pow(x-1,3)+1.35*Math.pow(x-1,2),L=(a,b,x)=>a+(b-a)*x,rnd=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)},PI=Math.PI;
const K={manifestoija:['Panee asiat alulle omasta aloitteestaan.','Kertoo muille ennen kuin toimii','#0b1f3fcc','#0b1f3ff5','50% 100%'],generaattori:['Tasainen elinvoima, joka syttyy vastatessa.','Odottaa, mihin keho vastaa','#4a2c05cc','#3a2103f7','50% 20%','34px'],mg:['Vastaa, etenee nopeasti ja tekee monta asiaa.','Odottaa, mihin keho vastaa','#5a0c38cc','#43082af7','50% 20%','25px'],projektori:['Näkee, miten ihmiset ja asiat toimivat paremmin.','Odottaa kutsua isoissa asioissa','#0a3f5ecc','#06304af7','70% 12%'],heijastaja:['Peilaa ympäristöään ja aistii, miten yhteisö voi.','Odottaa kuukierron ennen isoja päätöksiä','#333f55cc','#232d40f7','50% 18%','34px']},ID=Object.keys(K);
/* esittelyn aikataulu (s) */
const I0=.5,IS=4.8,FAN=I0+5*IS+.6,FL=FAN+1.5,SH=FL+1,SHE=SH+2.55,END=SHE+.6;
/* paljastuksen aikataulu (s) */
const RI=1.4,GR=2.4,CH=3.3,FLIP=6.2,LAND=7.7,FIN=LAND+1;
const ORD=[[0,1,2,3,4],[2,0,4,1,3],[4,2,3,0,1],[1,3,0,4,2]];
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let root=null,raf=0,t0=0,mode='',me=0,E={},done=null,fin=false,seen=false,parts=[];
const cards=T=>ID.map((k,i)=>{const[d,s,a,b,po,nz]=K[k];return`<div class="kc" data-k="${k}"><div class="kb"></div><div class="ke" style="--t1:${a};--t2:${b}"><div class="im" style="background-image:url(bg-${k}.webp);background-position:${po}"></div><div class="gr"></div><div class="tx" data-type="${k}"${nz?` style="--nz:${nz}"`:''}><h2>${T[k].name}</h2><div class="pr">${T[k].share.replace(' %','\u00a0%')} ihmisistä</div><p>${d}</p><div class="st">${s}</div></div><div class="kh"></div></div><div class="ks"><i></i></div></div>`}).join('');
const stage=(T,inner)=>`<div class="ksky"></div><div class="kst"><div class="kray"></div><div class="kglo"></div><div class="kbeam"></div><canvas></canvas>${cards(T)}${inner}</div><div class="kfl"></div>`;
/* alku: kortin paikka hetkellä t */
function pose(i,t){const ti=I0+i*IS,a=p(t,ti,ti+.65);if(t<ti)return{x:196,y:1120,s:.8,r:0,f:0,z:0,o:0};
 let x=196,y=L(1180,400,ob(a)),s=L(.82,1.04,eo(a)),r=L(i%2?16:-16,0,eo(a)),f=0,z=20+i;
 const b=io(p(t,ti+IS-.08,ti+IS+.5));x=L(x,40+i*78,b);y=L(y,756,b)-Math.sin(PI*b)*50;s=L(s,.235,b);
 const q=io(p(t,FAN+i*.04,FAN+.65+i*.04)),an=(i-2)*13,ra=an*PI/180;x=L(x,196+Math.sin(ra)*300,q);y=L(y,425+(1-Math.cos(ra))*300,q);s=L(s,.5,q);r=L(r,an,q);
 const fl=io(p(t,FL+i*.1,FL+i*.1+.5));f=fl*PI;y-=Math.sin(PI*fl)*26;
 const g=io(p(t,SH,SH+.4));x=L(x,196,g);y=L(y,392,g);s=L(s,.55,g);r=L(r,0,g);
 if(t>SH+.4){const u=(t-SH-.4)/.46,n=Math.min(2,Math.floor(u)),v=cl(u-n);if(u<3){const A=ORD[n].indexOf(i),B=ORD[n+1].indexOf(i),d=(B%2?1:-1)*(1+.25*B),m=Math.sin(PI*v);x+=d*84*m;r+=d*15*m;y+=(-26+B*13)*m;z=v<.5?A:B}else{const w=p(t,SH+1.78,SHE),h=i/5*PI*2+io(w)*PI*4,R=Math.sin(PI*w)*104;x+=Math.cos(h)*R;y+=Math.sin(h)*R*.62;r+=Math.sin(PI*w)*Math.cos(h)*24;z=w>.97?ORD[3].indexOf(i):Math.round(10+Math.sin(h)*5)}}
 if(t>=SHE){const P=ORD[3].indexOf(i);z=P;const j=eo(p(t,SHE,SHE+.2));x+=(P-2)*1.6*j;y+=-(P-2)*2.4*j;r+=(P-2)*1.1*j}
 return{x,y,s,r,f,z,o:1}}
/* paljastus: oma kortti nousee pakasta */
function rise(i,t){const P=(i-me+5)%5;let x=196+(P-2)*1.6,y=L(212,545,io(p(t,0,.7)))-(P-2)*2.4,s=L(.5,.62,io(p(t,0,.7))),r=(P-2)*1.1,f=PI,z=i===me?2:P+3,o=1,g=0;
 const v=p(t,.7,RI)*(1-p(t,RI,RI+.2));x+=Math.sin(t*62+i)*2.6*v;r+=Math.sin(t*49+i*2)*1.5*v;
 if(i!==me){const k=io(p(t,GR-.1,GR+.7));return{x,y:y+k*560,s,r,f,z,o:1-p(t,GR+.4,GR+.7)}}
 const e=io(p(t,RI,GR));x=L(x,196,e);y=L(y,250,e);s=L(s,.66,e);r=L(r,0,e);z=e>.62?40:2;const h=io(p(t,GR,GR+.85));y=L(y,412,h);s=L(s,1.12,h);if(t>GR)y+=Math.sin(t*1.8)*3*h;
 const q=p(t,FLIP,LAND),e2=q<.5?2*q*q:1-Math.pow(-2*q+2,2.6)/2;s*=1-.07*Math.sin(p(t,FLIP-.35,FLIP)*PI/2)*(1-q)+.05*Math.sin(PI*q);r+=Math.sin(PI*q)*-5;f=PI+e2*PI*5;
 return{x,y,s,r,f,z,o,g:p(t,.7,RI+.3)}}
function put(el,c){const face=Math.cos(c.f)>=0,d=face?c.f:c.f-PI,a=Math.atan2(Math.sin(d),Math.cos(d))*180/PI;el.style.opacity=c.o;el.style.visibility=c.o>0?'visible':'hidden';el.style.zIndex=c.z+10;el.style.transform=`translate(${c.x}px,${c.y}px) scale(${c.s}) rotate(${c.r}deg) perspective(1000px) rotateY(${a}deg)`;if(el._f!==face){el._f=face;el.children[0].style.visibility=face?'hidden':'inherit';el.children[1].style.visibility=face?'inherit':'hidden'}return face}
function shine(el,v,face){const s=el.lastElementChild,on=v>0&&v<1&&face;s.style.visibility=on?'inherit':'hidden';if(on)s.firstElementChild.style.transform=`translateX(${L(-190,420,v)}px) rotate(16deg)`}
const show=(e,v,dy=0)=>{if(!e)return;e.style.opacity=v;e.style.visibility=v>.01?'visible':'hidden';e.style.transform=`translateY(${dy}px)`};
function dots(t,k){const c=E.cv,x=c.getContext('2d'),q=c.width/392;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,392,848);for(let i=0;i<44;i++){x.globalAlpha=.2+.6*Math.abs(Math.sin(t*1.4+i));x.fillStyle=i%4?'#fff':'#f7c95e';x.beginPath();x.arc(rnd(i)*392,(rnd(i+99)*848-t*9*(1+rnd(i+7))+84800)%848,.5+rnd(i+3)*1.1,0,7);x.fill()}if(k)k(x)}
function intro(t){E.c.forEach((el,i)=>{const face=put(el,pose(i,t)),ti=I0+i*IS;shine(el,p(t,ti+.55,ti+1.35),face)});
 const a=eo(p(t,.1,.6));show(E.t1,Math.min(a,1-p(t,SH,SH+.3)),(1-a)*14);const b=eo(p(t,SHE+.05,SHE+.5));show(E.t2,b,(1-b)*14);show(E.b1,b,(1-b)*20);show(E.sk,1-p(t,SHE-.3,SHE));
 dots(t,x=>{for(let i=0;i<30;i++){const s0=SH+.6+.46*Math.floor(i/10),q=p(t,s0,s0+.55);if(q>0&&q<1){const n=rnd(i)*7;x.globalAlpha=(1-q)*.8;x.fillStyle='#ffd873';x.beginPath();x.arc(196+Math.cos(n)*(80+130*eo(q)),392+Math.sin(n)*(110+110*eo(q)),1.4,0,7);x.fill()}}})}
function reveal(t){E.c.forEach((el,i)=>{const c=rise(i,t),face=put(el,c);if(i===me){el.style.boxShadow=`0 0 ${30+50*(c.g||0)}px ${6*(c.g||0)}px rgba(246,198,90,${.55*(c.g||0)}),0 24px 50px -14px #000`;shine(el,t>LAND?p(t,LAND-.05,LAND+1):0,face)}else shine(el,0,face)});
 const TX=t<GR+.5?'Luetaan syntymähetkesi taivasta':t<CH+1.5?'Porttisi syttyvät':'Keskuksesi määrittyvät';if(E.t3.textContent!==TX)E.t3.textContent=TX;show(E.t3,Math.min(p(t,.5,.9),1-p(t,FLIP-.2,FLIP),Math.max(1-p(t,GR-.15,GR+.05),p(t,GR+.7,GR+.95))));
 const a=eo(p(t,LAND-.05,LAND+.5)),b=eo(p(t,LAND+.5,LAND+1));show(E.t4,a,(1-a)*18);show(E.b2,b,(1-b)*22);show(E.nt,b);show(E.sk,1-p(t,LAND-.2,LAND));show(E.bk,b);
 E.gk.style.opacity=p(t,CH-.1,CH+.4);E.g.forEach((g,i)=>{const s=CH+.35+i*.06,v=p(t,s,s+.35);g.style.opacity=v;g.style.transform=v<1?`scale(${L(2.8,1,eo(v))})`:'none'});E.l.forEach((l,i)=>{l.style.opacity=p(t,CH+.75+i*.035,CH+1.1+i*.035)});E.ce.forEach((k,i)=>{k.style.opacity=p(t,CH+1.75+i*.12,CH+2.15+i*.12)});
 const gl=p(t,GR,GR+.8);E.glo.style.opacity=gl*(.45+.55*Math.sin(PI*p(t,FLIP,LAND+.3)));E.ray.style.opacity=gl*(.3+.7*p(t,FLIP,LAND));E.ray.style.transform=`rotate(${t*14}deg)`;E.be.style.opacity=p(t,.7,RI+.5)*(1-p(t,GR-.35,GR+.1));E.fl.style.opacity=.6*p(t,LAND-.12,LAND+.05)*(1-p(t,LAND+.05,LAND+.36));
 dots(t,x=>{const sw=p(t,.7,1.3)*(1-p(t,GR+.5,GR+1.2));if(sw>0)for(let i=0;i<60;i++){const u=(t*.55+rnd(i))%1,n=rnd(i+9)*7+u*9,R=(1-u)*170*(.5+rnd(i+4));x.globalAlpha=sw*Math.sin(PI*u);x.fillStyle=i%3?'#ffd873':'#fff';x.beginPath();x.arc(196+Math.cos(n)*R,L(600,180,u)+Math.sin(n)*R*.3,.8+rnd(i+2)*1.8,0,7);x.fill()}
  const u=p(t,LAND-.12,LAND+1.5);if(u>0&&u<1){for(let i=0;i<110;i++){const n=rnd(i)*7,v=(120+rnd(i+5)*420)*eo(u);x.globalAlpha=(1-u)*(.5+.5*Math.abs(Math.sin(t*11+i)));x.fillStyle=['#ffd873','#fff','#8fe6ff','#ff9d5c'][i%4];x.beginPath();x.arc(196+Math.cos(n)*(90+v),412+Math.sin(n)*(150+v)+u*u*90,1+rnd(i+8)*2.6,0,7);x.fill()}x.globalAlpha=(1-u)*.8;x.strokeStyle='#ffe3a0';x.lineWidth=3*(1-u)+.5;x.beginPath();x.ellipse(196,412,160+u*320,240+u*360,0,0,7);x.stroke()}})}
const ends=()=>mode==='intro'?END:FIN;
function frame(now){if(!root||!root.isConnected){stop();return}if(document.hidden){raf=requestAnimationFrame(frame);return}const d=Math.min(.05,(now-(E.last||now))/1000);E.last=now;t0+=d;let t=t0;
 if(still())t=mode==='intro'?(t<I0+5*IS?I0+Math.floor(t/IS)*IS+1.4:END+.1):FIN+.1;
 (mode==='intro'?intro:reveal)(t);if(t>=ends()&&!fin){fin=true;if(mode==='intro')seen=true}
 raf=requestAnimationFrame(frame)}
const stop=()=>{cancelAnimationFrame(raf);raf=0;removeEventListener('resize',fit);root=null};
function fit(){if(!root)return;const W=root.clientWidth,H=root.clientHeight,k=Math.min(W/392,H/848,1.25),s=root.querySelector('.kst');s.style.transform=`translate(${(W-392*k)/2}px,${Math.max(0,(H-848*k)/2)}px) scale(${k})`;const c=E.cv,q=Math.min(2,devicePixelRatio||1)*k;c.width=392*q;c.height=848*q}
function start(m){stop();root=document.querySelector('.kor');if(!root)return;mode=m;fin=false;const $=s=>root.querySelector(s);E={c:[...root.querySelectorAll('.kc')],cv:$('canvas'),t1:$('.kt1'),t2:$('.kt2'),t3:$('.kt3'),t4:$('.kt4'),b1:$('.kb1'),b2:$('.kb2'),sk:$('.ksk'),bk:$('.kbk'),nt:$('.knt'),glo:$('.kglo'),ray:$('.kray'),be:$('.kbeam'),fl:$('.kfl'),gk:$('.kgk')};addEventListener('resize',fit);fit();
 if(m==='reveal'){E.g=[...E.gk.querySelectorAll('.gg')].filter(g=>g.querySelector('.ga,.gd')).sort((a,b)=>a.querySelector('circle').getAttribute('cy')-b.querySelector('circle').getAttribute('cy'));E.l=[...E.gk.querySelectorAll('path.p,path.d,path.b,path.b2')];E.ce=[...E.gk.querySelectorAll('path.c.on')];E.ce.forEach(c=>{const k=c.cloneNode();k.classList.remove('on');c.before(k)})}
 raf=requestAnimationFrame(frame)}
return{
/* uusi käyttäjä: esittely ja pakka */
intro:(T,back)=>`<div class="kor">${stage(T,`<div class="kt kt1"><h1>Viisi tyyppiä</h1><p>Yksi näistä on sinun</p></div><div class="kt kt2"><h1>Mikä kortti on sinun?</h1><p>Syntymähetkesi kääntää sen esiin</p></div><button class="kg kb1" data-do="type" data-v="">Laske karttani<i aria-hidden="true">›</i></button>${back}`)}<button class="ksk" data-do="kskip">Ohita</button></div>`,
reveal:(T,ty,svg,name,note,h)=>{me=ID.indexOf(ty);return`<div class="kor">${stage(T,`<div class="kt kt3" role="status"></div><div class="kt kt4"><p>${h(name)}, olet</p><h1 data-type="${ty}">${T[ty].name}</h1></div>${note?`<p class="kt knt">${note}</p>`:''}<button class="kg kb2" data-do="ready">Astu maailmaasi<i aria-hidden="true">›</i></button>`).replace(`data-k="${ty}"><div class="kb">`,`data-k="${ty}"><div class="kb"><div class="kgk">${svg}</div>`)}<button class="ksk" data-do="kskip">Ohita</button><button class="kbk" data-do="pop" data-v="start">Muuta tietoja</button></div>`},
deck:'<div class="kdk" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>',
run(m){t0=m==='intro'&&seen?END:0;start(m)},skip(){t0=Math.max(t0,ends())},end(){t0=ends()},stop,
/* kortti laajenee maailmaksi sivun päälle */
enter(ty){const c=root&&root.querySelector(`[data-k="${ty}"]`);if(!c||still())return;const r=c.getBoundingClientRect(),d=document.createElement('div'),dark=document.documentElement.dataset.mode==='dark';d.className='kin';d.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background-image:url(${dark?'yo':'bg'}-${ty}.webp);background-position:${K[ty][4]}`;document.body.append(d);d.getBoundingClientRect();requestAnimationFrame(()=>{const w=Math.min(innerWidth,520);d.style.cssText=`left:${(innerWidth-w)/2}px;top:0;width:${w}px;height:${innerHeight}px;border-radius:0;background-image:url(${dark?'yo':'bg'}-${ty}.webp)`});setTimeout(()=>d.classList.add('o'),950);setTimeout(()=>d.remove(),1600)},
get t(){return t0},set t(v){t0=v}}})();
