/* Ratko: kysymykset ja vastaus tyypin, auktoriteetin ja avointen keskusten mukaan.
   Säännöt: Jovian Archive (Manifestor, Projector, Reflector, Inner Authority, Strategy and Authority), tarkistettu 16.12.2026. */
(function(root){
const KIND={paatos:['Pitää päättää','Kyllä vai ei, nyt vai myöhemmin'],jumi:['En pääse eteenpäin','Asia junnaa tai kohtaa vastustusta'],tunne:['Onko tämä tunne minun?','Kartta ja päivän transiitit vastaavat'],paine:['Paine painaa','Kiire, huoli tai muiden vaatimus']};
/* tunne -> keskus. Määritelty keskus on tasainen, avoin ottaa vaikutteita muista ja transiiteista ja vahvistaa niitä (Jovian Archive: Centers, tarkistettu 17.12.2026) */
const FE=[['solar','Voimakas tunne: ilo, suru, kiukku tai jännitys'],['perna','Pelko tai turvattomuus'],['juuri','Kiire tai levottomuus'],['sydan','Tarve todistaa tai luvata'],['g','Epäselvyys siitä, kuka olen tai minne menen'],['sakraali','Vire päällä, en osaa lopettaa'],['paa','Kysymykset pyörivät päässä'],['ajna','Tarve olla varma asiasta'],['kurkku','Tarve puhua tai tulla huomatuksi']];
const TN={solar:'Kaikki tunne tilanteessa ei ole sinun.',perna:'Osa pelosta voi olla muiden.',juuri:'Kiire ei ole sinun, eikä kaikkea tarvitse saada pois alta.',sakraali:'Lopeta ennen kuin olet uupunut.'};
/* mitä avoimen keskuksen paineelle kuuluu sanoa */
const PN={paa:'Kysymys voi olla jonkun muun. Sinun ei tarvitse vastata siihen.',ajna:'Sinun ei tarvitse olla varma eikä esittää varmaa.',kurkku:'Sinun ei tarvitse puhua saadaksesi huomiota.',g:'Suuntaa ei löydy pakottamalla. Oikea paikka tuo oikeat ihmiset.',sydan:'Sinun ei tarvitse todistaa mitään, joten älä lupaa todistaaksesi.',solar:'Välttelet totuutta, jotta kukaan ei suutu. Kaikki tunne tilanteessa ei ole sinun.',sakraali:'Et tunnista luontaisesti, milloin riittää. Lopeta ennen kuin olet uupunut.',perna:'Pidät kiinni jostain, mikä ei tee sinulle hyvää. Osa pelosta voi olla muiden.',juuri:'Kiirehdit päästäksesi paineesta. Kiire ei ole sinun, eikä kaikkea tarvitse saada pois alta.'};
const PQ={paa:'Yritän vastata kysymykseen, joka ei ole minun',ajna:'Esitän varmaa',kurkku:'Puhun saadakseni huomiota',g:'Etsin suuntaa pakolla',sydan:'Yritän todistaa jotain',solar:'Välttelen totuutta, jotta kukaan ei suutu',sakraali:'En tiedä, milloin riittää',perna:'Pidän kiinni jostain, mikä ei tee hyvää',juuri:'Kiirehdin päästäkseni paineesta'};
const MUST={manifestoija:'viha',generaattori:'turhautuminen',mg:'turhautuminen',projektori:'katkeruus',heijastaja:'pettymys'};
const SAC=['generaattori','mg'],INF=['manifestoija','mg'];
/* auktoriteetin kysymys: aihe vaihtuu tilanteen mukaan */
const AQ={
sakraalinen:{id:'keho',q:{paatos:'Mitä kehosi vastasi ensimmäisenä?',jumi:'Mitä kehosi vastaa: jatkatko tätä yhä?',ihminen:'Mitä kehosi vastaa: otatko asian puheeksi?'},s:'Äännähdys tai tuntemus ennen sanoja. Voit pyytää jotakuta kysymään sinulta ääneen.',o:[['1','Kyllä'],['0','Ei'],['x','Ei mitään'],['p','Vain pää sanoo kyllä']]},
pernan:{id:'vaisto',q:{paatos:'Mitä ensimmäinen aavistuksesi sanoi?',jumi:'Mitä ensimmäinen aavistuksesi sanoi: jatkatko tätä?',ihminen:'Mitä ensimmäinen aavistuksesi sanoi: otatko asian puheeksi nyt?'},s:'Vaisto puhuu kerran, hiljaa ja heti.',o:[['1','Kyllä'],['0','Ei, jokin varoitti'],['x','En huomannut mitään'],['h','Sama huoli pyörii mielessä']]},
egom:{id:'tahto',q:{paatos:'Mitä kuulet, kun sanot asian ääneen suunnittelematta?',jumi:'Sano ääneen: jatkanko tätä? Mitä kuulet?',ihminen:'Sano ääneen: otanko tämän puheeksi? Mitä kuulet?'},o:[['1','Haluan'],['0','En halua'],['p','Minun pitäisi'],['x','En ole sanonut sitä ääneen']]},
egop:{id:'tahto',q:{paatos:'Haluatko tämän, ja saatko siitä itse jotain?',jumi:'Haluatko yhä jatkaa, ja saatko tästä itse jotain?',ihminen:'Haluatko ottaa asian puheeksi, ja saatko siitä itse jotain?'},o:[['1','Haluan, ja hyödyn siitä'],['0','En halua'],['p','Haluan, mutta tingin itsestäni'],['x','En tiedä vielä']]},
itse:{id:'aani',q:{paatos:'Miltä kuulosti, kun puhuit tämän ääneen?',jumi:'Miltä kuulosti, kun puhuit jatkamisesta ääneen?',ihminen:'Miltä kuulosti, kun puhuit puheeksi ottamisesta ääneen?'},s:'Kuuntele äänensävyäsi, älä perusteluja.',o:[['1','Aidolta: kyllä'],['0','Ontolta tai eiltä'],['x','En ole puhunut tästä ääneen'],['n','Sain lähinnä neuvoja']]},
mentaalinen:{id:'peili',q:{paatos:'Oletko puhunut tästä eri ihmisille eri paikoissa?',jumi:'Oletko puhunut jatkamisesta eri ihmisille eri paikoissa?',ihminen:'Oletko puhunut tästä jollekin ulkopuoliselle eri paikoissa?'},s:'Hyvä kuuntelija ei neuvo, vaan antaa sinun kuulla itsesi.',o:[['1','Kyllä, ja se kallistuu kylläksi'],['0','Kyllä, ja se kallistuu eiksi'],['x','Kyllä, mutta se ei selkene'],['n','En vielä']]}};
const R=(v,h,t,o={})=>({v,h,t,why:[],next:[],care:[],days:1,...o});

function flow(x){const{type:T,auth:A,open=[],k:K0,a,runs=[],day=0}=x,ask=q=>{if(a[q.id]===undefined)throw{q};return a[q.id]},has=c=>open.includes(c);let k=K0,care=[];
 const pains=q=>{if(!open.length)return[];const r=ask({id:'paineet',multi:1,q,s:'Nämä tulevat avoimista keskuksistasi. Valitse kaikki, jotka osuvat.',o:open.map(c=>[c,PQ[c]])});return r.filter(c=>PN[c])};
 const kerrottu=(q,s)=>ask({id:'kerrottu',q,s,o:[['1','Kyllä'],['0','Eivät vielä'],['n','Vaikuttaa vain minuun']].map(y=>K0==='ihminen'?y[0]==='1'?['1','Kyllä']:y[0]==='0'?['0','Ei']:null:y).filter(Boolean)});
 const kerro=t=>R('kerro','Kerro ensin.',t,{why:['s'],next:['Kerro lyhyesti, mitä aiot ja milloin.','Et pyydä lupaa etkä ole velkaa perusteluja tai väittelyä.',T==='mg'?'Kerro myös, jos suunta vaihtuu matkalla.':'Toimi vasta, kun olet kertonut.'],care,inform:1,days:1});
 /* auktoriteetti: kylla, ei tai odota */
 const auth=()=>{
  if(A==='emotionaalinen'){
   const m=ask({id:'aalto',q:'Missä kohtaa tunneaaltoa olet nyt?',o:[['huippu','Innostunut'],['tyyni','Tyyni'],['pohja','Alamaissa'],['hermo','Kireä tai hermostunut']]}),
    v=ask({id:'ans',q:{paatos:'Mitä vastaat juuri nyt?',jumi:'Haluatko yhä jatkaa tätä?',ihminen:'Haluatko ottaa asian puheeksi?'}[k],s:SAC.includes(T)?'Kuuntele kehoasi, älä perusteluja.':'',o:[['1','Kyllä'],['0','Ei'],['x','En tiedä']]}),
    P=runs.filter(r=>r.a&&r.a.ans!==undefined&&r.d!==x.today);
   if(m!=='tyyni')return{s:'odota',t:{huippu:'Olet aallon huipulla. Älä lupaa vielä mitään.',pohja:'Olet aallon pohjalla. Älä luovuta vielä.',hermo:'Olet kireä, eikä kireys ole selkeyttä.'}[m],n:['Nuku ainakin yhden yön yli. Isossa asiassa anna useampi yö.','Vastaa samaan kysymykseen uudelleen, kun olet eri mielialassa. Vertaan vastauksiasi.'],d:1};
   if(v==='x')return{s:'odota',t:'Olet tyyni, mutta vastausta ei vielä ole. Aalto ei ole käynyt loppuun.',n:['Nuku yön yli ja vastaa uudelleen.'],d:1};
   const y=P.length?(P.every(r=>r.a.ans===v)?'pysyi':'vaihtui'):ask({id:'yo',q:'Onko vastaus pysynyt samana eri mielialoissa?',o:[['pysyi','Kyllä, ainakin yhden yön yli'],['vaihtui','Se on vaihdellut'],['eka','Mietin tätä ensimmäistä kertaa']]});
   if(y==='pysyi')return{s:v==='1'?'kylla':'ei',t:'Vastauksesi on pysynyt samana eri mielialoissa. Se on sinun selkeytesi.'};
   return{s:'odota',t:y==='vaihtui'?'Vastauksesi vaihtelee aallon mukana, joten selkeyttä ei ole vielä.':'Tämä on vasta ensimmäinen vastauksesi.',n:['Nuku yön yli ja vastaa uudelleen. Vertaan vastauksiasi.'],d:y==='vaihtui'?2:1}}
  if(A==='kuu'){
   if(k==='ihminen')return{s:'kylla',t:'Tunne pysyy myös yksin ollessasi, joten se on sinun.'};
   if(k==='paatos'&&a.koko==='arki')return{s:'kylla',t:'Arkinen asia ei tarvitse kuukiertoa, ja paikka tuntuu sinusta hyvältä.'};
   const e=day>=29?'c':ask({id:'kierto',q:'Milloin asia tuli eteesi?',o:[['a','Viikon sisällä'],['b','1–4 viikkoa sitten'],['c','Yli kuukausi sitten']]});
   if(e!=='c')return{s:'odota',t:'Kuukierto on vielä kesken.',n:['Puhu asiasta luotettujen kanssa kuukauden aikana. Kuuntele, miten oma äänesi muuttuu, älä heidän neuvojaan.','Jos joku hoputtaa, kerro, milloin vastaat. Sitä ei tarvitse perustella.'],d:day?Math.max(1,29-day):e==='a'?29:14};
   const v=ask({id:'kanta',q:'Mihin kantasi on asettunut kuukauden aikana?',o:[['1','Kyllä'],['0','Ei'],['x','Se vaihtelee yhä']]});
   return v==='x'?{s:'odota',t:'Kantasi ei ole asettunut. Anna toisen kierron näyttää suunta.',n:['Kirjaa, missä paikassa ja kenen seurassa kantasi muuttuu.'],d:29}:{s:v==='1'?'kylla':'ei',t:'Kantasi on asettunut kokonaisen kuukierron aikana.'}}
  const Q=AQ[A],v=ask({id:Q.id,q:Q.q[k],s:Q.s||'',o:Q.o});
  if(v==='1')return{s:'kylla',t:{sakraalinen:'Kehosi sanoi kyllä ennen kuin ehdit perustella.',pernan:'Vaistosi sanoi kyllä.',egom:'Sanoit ääneen, että haluat tämän.',egop:'Haluat tämän ja hyödyt siitä itse.',itse:'Oma äänesi vahvisti sen.',mentaalinen:'Suunta selkeni, kun puhuit siitä eri paikoissa.'}[A]};
  if(v==='0')return{s:'ei',t:{sakraalinen:'Kehosi sanoi ei.',pernan:'Vaistosi varoitti. Sitä ei tarvitse perustella.',egom:'Et halua tätä.',egop:'Et halua tätä.',itse:'Oma äänesi kuulosti ontolta.',mentaalinen:'Suunta kallistui eiksi, kun puhuit siitä eri paikoissa.'}[A]};
  return{s:'odota',d:A==='mentaalinen'?3:1,...{
   sakraalinen:v==='p'?{t:'Pääsi sanoo kyllä, mutta kehosi ei. Se ei vielä riitä.',n:['Pyydä jotakuta kysymään sinulta kyllä–ei-kysymys ja kuuntele ensimmäistä ääntä.']}:{t:'Hiljaisuus tarkoittaa: ei vielä.',n:['Pyydä jotakuta kysymään sama asia toisin, kyllä–ei-kysymyksenä.','Älä ohita hiljaisuutta järkisyillä.']},
   pernan:v==='h'?{t:'Toistuva huoli on mielen hälyä, ei vaistoa.',n:['Anna huolen olla äläkä päätä sen perusteella.','Toimi vasta, kun saat uuden, selvän aavistuksen.']}:{t:'Vaistosi ei ole vielä puhunut, eikä sitä voi pakottaa.',n:['Toimi vasta, kun saat selvän aavistuksen.']},
   egom:v==='p'?{t:'”Pitäisi” ei ole tahtoa. Älä lupaa ilman halua.',n:['Sano asia ääneen uudelleen, kun kukaan ei painosta.']}:{t:'Et ole vielä kuullut, mitä haluat.',n:['Puhu asiasta ääneen suunnittelematta ja kuuntele, mitä sanot ensimmäisenä.']},
   egop:v==='p'?{t:'Tingit omasta arvostasi. Älä sitoudu puolella sydämellä.',n:['Kysy: mitä haluan, ja mitä minä tästä saan?']}:{t:'Et tiedä vielä, mitä haluat.',n:['Puhu asiasta ihmisten kanssa, jotka ajattelevat parastasi.','Kysy: mitä haluan, ja mitä minä tästä saan?']},
   itse:v==='n'?{t:'Neuvot peittivät oman äänesi.',n:['Puhu uudelleen jollekulle, joka vain kuuntelee.']}:{t:'Et ole vielä kuullut omaa ääntäsi.',n:['Puhu asia ääneen luotetulle, joka ei neuvo. Kuuntele, mitä sanot.']},
   mentaalinen:v==='n'?{t:'Et ole vielä kuullut itseäsi tarpeeksi.',n:['Puhu asiasta muutamalle luotetulle, joka vain kuuntelee.','Huomaa, missä paikassa ajatus kevenee.']}:{t:'Asia ei ole vielä selkeä.',n:['Vaihda paikkaa ja puhu siitä uudelleen.','Älä anna määräajan pakottaa.']}}[A]}};
 const wait=r=>R('odota','Odota.',r.t,{why:['a'],next:r.n||[],care,days:r.d||1});
 const no=(r,h,n)=>R('ei',h,r.t,{why:['a','s'],next:n,care,days:7});
 const go=(r,h,n,why=['a','s'])=>R('etene',h,r.t,{why,next:n,care,days:7});
 const noN=()=>({manifestoija:['Kerro päätöksesi niille, joihin se vaikuttaa.'],generaattori:['Vapauta voimasi asiaan, johon kehosi vastaa kyllä.'],mg:['Kerro suunnanmuutoksesta niille, joihin se vaikuttaa.','Vapauta voimasi asiaan, johon kehosi vastaa kyllä.'],projektori:['Kieltäydy ja odota seuraavaa kutsua.'],heijastaja:['Kerro vastauksesi. Sitä ei tarvitse perustella.']}[T]);

 /* tunne: oma vai muualta */
 if(k==='tunne'){const c=ask({id:'tunne',q:'Mitä tunnet?',o:FE}),b=(x.bor||{})[c],tn=TN[c]||PN[c],I=(v,h,t,n)=>R(v,h,t,{next:n,info:1,cen:c});
  if(!has(c))return I('oma','Se on sinun.','Tämä keskus on sinulla määritelty. Se toimii samalla tavalla, oli seurassasi kuka tahansa.',[c==='solar'?'Anna aallon mennä ohi. Älä päätä huipulla etkä pohjalla.':'Päätä auktoriteetillasi, älä tämän tunteen varassa.','Muut voivat aistia sen sinusta.']);
  const s=ask({id:'seura',q:'Milloin tunnet sen?',o:[['h','Vain muiden seurassa'],['o','Myös yksin ollessani'],['x','En tiedä vielä']]});
  if(s==='h')return I('muu','Se ei ole sinun.','Tämä keskus on sinulla avoin. Se ottaa tunteen ympärilläsi olevista ihmisistä ja vahvistaa sitä.'+(b?` Myös päivän transiitti vaikuttaa siihen, ${b} asti.`:''),['Ota etäisyyttä ja katso, mitä jää jäljelle.',tn]);
  if(s==='o')return b?I('laina','Se on lainassa.',`Transiitti määrittää avoimen keskuksesi ${b} asti, ja siksi tunnet sen myös yksin.`,['Huomaa tunne, mutta älä tee sen varassa päätöksiä.',tn]):I('muu','Se on tullut muualta.','Tämä keskus on sinulla avoin, eikä se ole tasainen. Mikään transiitti ei nyt vaikuta siihen, joten mieti, kenen seurassa olet ollut.',['Anna sen mennä ohi. Sinun ei tarvitse ratkaista sitä.',tn]);
  return I('laina',b?'Se voi olla lainassa.':'Kokeile yksin.',`Tämä keskus on sinulla avoin.${b?` Transiitti määrittää sen ${b} asti.`:' Se ottaa vaikutteita muista ihmisistä ja vahvistaa niitä.'}`,['Ole hetki yksin. Jos tunne hellittää, se tuli muilta.',tn])}

 /* paine: ensin mitä se on, sitten tarvittaessa päätös */
 if(k==='paine'){const p=pains('Mikä näistä on totta juuri nyt?');
  if(p.length)care=p;
  if(ask({id:'paattaa',q:'Vaatiiko tilanne sinulta päätöstä?',o:[['1','Kyllä'],['0','Ei']]})==='0')
   return p.length?R('irti','Älä toimi paineesta.',p.length>1?'Paine tulee avoimista keskuksistasi. Se ei ole käsky.':'Paine tulee avoimesta keskuksestasi. Se ei ole käsky.',{why:['o','s'],next:[{manifestoija:'Toimi vasta, kun halu on oma, ja kerro siitä ensin.',generaattori:'Käytä voimasi vain siihen, mihin kehosi vastaa kyllä.',mg:'Käytä voimasi vain siihen, mihin kehosi vastaa kyllä.',projektori:'Lepää. Vaatimus ei ole kutsu.',heijastaja:'Ole hetki yksin, jotta muiden energia irtoaa sinusta.'}[T]],care,days:3})
    :R('irti','Pysähdy strategiaasi.','Avoimet keskuksesi eivät selitä tätä painetta.',{why:['s','a'],next:[{manifestoija:'Tarkista, tietävätkö muut, mitä teet. Vastustus vähenee, kun olet kertonut.',generaattori:'Tarkista, vastasitko johonkin vai aloititko itse.',mg:'Tarkista, vastasitko johonkin vai aloititko itse, ja kerro muille suunnastasi.',projektori:'Tarkista, onko sinut kutsuttu tähän.',heijastaja:'Tarkista, onko paikka sinulle hyvä. Ole sitten hetki yksin.'}[T]],care,days:3});
  k='paatos'}

 const paikka=()=>ask({id:'paikka',q:'Tuntuuko tämä paikka ja nämä ihmiset sinusta hyviltä?',s:'Paikka ensin, sitten ihmiset, viimeisenä sitoumukset.',o:[['1','Kyllä'],['0','Ei'],['x','Vaihtelee']]});
 const huonoP=()=>R('odota','Vaihda ensin paikkaa.','Jos sulkeudut tai voit huonosti paikassa, se on sinulle luotettava tieto.',{why:['s'],next:['Ole hetki poissa ja yksin, jotta muiden energia irtoaa.','Älä sitoudu mihinkään tässä paikassa.'],care,days:7});

 /* ---------- päätös ---------- */
 if(k==='paatos'){
  if(T==='manifestoija'){const o=ask({id:'oma',q:'Kenen halu tämä on?',o:[['1','Oma'],['0','Jonkun muun'],['v','Teen tämän vihasta']]});
   if(o==='v')return R('odota','Odota.','Viha on hälytys, ei lähtölupa.',{why:['s','a'],next:['Katso, kuka tai mikä on tielläsi ja jäikö jotain kertomatta.','Palaa auktoriteettiisi ja päätä vasta sitten.'],care,days:1});
   const r=auth();if(r.s==='odota')return wait(r);if(r.s==='ei')return no(r,'Ei.',o==='0'?['Sano ei. Sinulla on oikeus jättää muiden aloite väliin.',...noN()]:noN());
   if(!care.length)care=pains('Ohjaako jokin näistä valintaasi?');
   return kerrottu('Tietävätkö ne, joihin tämä vaikuttaa?')==='0'?kerro(r.t+' Järjestys on: ensin auktoriteetti, sitten kertominen, viimeisenä teko.'):go(r,'Etene.',['Aloita. Lupaa tai kutsua ei tarvita.','Työskentele pyrähdyksissä ja lepää, kun voima loppuu.'])}
  if(SAC.includes(T)){if(ask({id:'vaste',q:'Mistä tämä lähti?',o:[['1','Jokin tuli eteeni: kysymys, tarjous tai tilanne'],['0','Keksin sen itse']]})==='0')return R('odota','Odota vastetta.','Idea omasta päästä ei ole vielä vaste.',{why:['s'],next:['Katso, mitä eteesi tulee: kysymys, ilmoitus, keskustelu tai tarjous.','Kun jokin niistä koskee tätä, kuuntele, mitä kehosi vastaa.'],care,days:7,again:'Tuliko jotain eteesi?'});
   const r=auth();if(r.s==='odota')return wait(r);if(r.s==='ei')return no(r,'Ei.',noN());
   if(!care.length)care=pains('Ohjaako jokin näistä valintaasi?');
   if(T==='mg'&&kerrottu('Tietävätkö ne, joihin tämä vaikuttaa?')==='0')return kerro(r.t);
   return go(r,'Etene.',T==='mg'?['Ohita turhat vaiheet. Jos jokin jää puuttumaan, palaa siihen.','Saat korjata suuntaa, kunhan kerrot siitä.']:['Käytä voimasi tähän ja mene nukkumaan väsyneenä.','Kun tulee tasanne, pysy siinä.'])}
  if(T==='projektori'){const i=ask({id:'koko',q:'Kuinka isosta asiasta on kyse?',o:[['iso','Iso: työ, suhde, koti tai sitoumus'],['arki','Arkinen']]})==='iso'?ask({id:'kutsu',q:'Onko sinut kutsuttu tähän?',o:[['1','Kyllä, ja kutsuja sanoi, mitä minussa arvostaa'],['r','Olen jo kutsuttu tähän rooliin'],['v','Epämääräisesti tai kiireellä'],['0','Ei']]}):'arki';
   if(i==='0')return R('odota','Odota kutsua.','Iso asia tarvitsee kutsun. Ilman sitä joudut työntymään mukaan.',{why:['s'],next:['Älä tarjoudu äläkä tavoittele tunnustusta.','Syvennä sitä, minkä osaat, ja lepää.','Ole siellä, missä sinut huomataan.'],care,days:7,again:'Tuliko kutsu?'});
   if(i==='v')return R('odota','Odota oikeaa kutsua.','Imartelu tai kiirehtiminen ei ole tunnustusta.',{why:['s'],next:['Oikea kutsu nimeää jotain, mikä sinussa on totta.','Älä suostu vain päästäksesi mukaan.'],care,days:7,again:'Tuliko selvä kutsu?'});
   const r=auth();if(r.s==='odota')return wait(r);if(r.s==='ei')return no(r,'Ei.',i==='arki'?['Jätä se väliin. Arkinen asia ei tarvitse kutsua eikä perustelua.']:noN());
   if(!care.length)care=pains('Ohjaako jokin näistä valintaasi?');
   return go(r,'Etene.',i==='arki'?['Arkinen asia ei tarvitse kutsua.']:['Ota kutsu vastaan.','Työskentele lyhyissä jaksoissa ja lepää ennen kuin uuvut.'],i==='arki'?['a']:['a','s'])}
  /* heijastaja */
  const big=ask({id:'koko',q:'Kuinka isosta asiasta on kyse?',o:[['iso','Iso: työ, suhde, koti tai raha'],['arki','Arkinen']]})==='iso',p=paikka();if(p==='0')return huonoP();
  if(!big&&p==='x')return R('odota','Odota hetki.','Tunne paikasta vaihtelee, joten et ole vielä nähnyt sitä kokonaan.',{why:['s'],next:['Käy siellä eri päivinä ja eri ihmisten kanssa.'],care,days:3});
  const r=auth();if(r.s==='odota')return wait(r);if(r.s==='ei')return no(r,'Ei.',noN());
  if(!care.length)care=pains('Ohjaako jokin näistä valintaasi?');
  return go(r,'Etene.',big?['Kerro vastauksesi omalla aikataulullasi.','Pidä joka päivä aikaa yksin.']:['Pidä joka päivä aikaa yksin.'])}

 /* ---------- jumi ---------- */
 const voima=()=>ask({id:'voima',q:'Onko sinulla nyt voimaa tähän?',o:[['1','Kyllä'],['0',T==='manifestoija'?'Ei, pyrähdys on ohi':'Ei, olen väsynyt']]}),
  lepo=t=>R('lepaa','Lepää nyt.',t,{why:['s'],next:[T==='manifestoija'?'Lopeta, kun pyrähdys on ohi. Lepo ei ole laiskuutta.':'Mene lepäämään jo ennen kuin uuvut, ja suojele untasi.','Älä yritä pysyä generaattorien tahdissa.'],care,days:2});
 if(k==='jumi'){
  if(T==='manifestoija'){if(kerrottu('Tietävätkö ne, joihin tämä vaikuttaa, mitä olet tekemässä?')==='0')return kerro('Vastustus kasvaa, kun toimit hiljaa. Se vähenee, kun olet kertonut.');
   if(voima()==='0')return lepo('Voimasi tulee pyrähdyksinä, ja tämä pyrähdys on käytetty.');
   const r=auth();return r.s==='odota'?wait(r):r.s==='ei'?no(r,'Päästä irti.',['Lopeta tämä.',...noN()]):go(r,'Jatka.',['Olet kertonut, sinulla on voimaa ja auktoriteettisi sanoo kyllä. Tee tämä omalla tavallasi.','Jätä ylläpito muille, kun voit.'])}
  if(SAC.includes(T)){if(ask({id:'vaste',q:'Mistä tämä alkoi?',o:[['1','Vastasin johonkin, mikä tuli eteeni'],['0','Aloitin sen itse']]})==='0')return R('odota','Lakkaa työntämästä.',`Aloitit ilman vastetta, ja siitä syntyy ${MUST[T]}.`,{why:['s'],next:['Pysähdy, kunnes jokin ulkopuolelta koskee tätä: kysymys, pyyntö tai tilaisuus.','Kuuntele silloin, vastaako kehosi kyllä.'],care,days:7,again:'Tuliko jotain eteesi?'});
   if(T==='mg'){if(ask({id:'vaihe',q:'Jäikö jokin vaihe väliin?',o:[['1','Kyllä'],['0','Ei']]})==='1')return R('etene','Palaa ohitettuun vaiheeseen.','Ohitat vaiheita luonnostasi, ja joskus jokin niistä olikin tarpeen. Se ei ole epäonnistuminen.',{why:['s'],next:['Tee puuttuva vaihe nyt.','Kerro muille, jos aikataulu muuttuu.'],care,days:3});
    if(kerrottu('Tietävätkö muut, mitä teet ja mihin suuntaan?')==='0')return kerro('Liikut nopeasti, eivätkä muut pysy mukana. Vastustus vähenee, kun kerrot.')}
   const r=auth();return r.s==='odota'?wait(r):r.s==='ei'?no(r,'Päästä irti.',['Lopeta tämä. Velvollisuudesta jatkaminen uuvuttaa.',...noN()]):T==='mg'?go(r,'Jatka.',['Pidä suunta, mutta tee samalla muutakin. Yhden raiteen työ ei sovi sinulle.','Korjaa suuntaa, jos kehosi vastaus muuttuu.']):go(r,'Pysy. Olet tasanteella.',['Opit portaittain, ja tasanteella voimasi latautuu seuraavaa porrasta varten.','Älä lopeta turhautumisen takia. Lopeta vasta, jos kehosi sanoo ei.'])}
  if(T==='projektori'){const i=ask({id:'kutsu',q:'Onko sinut kutsuttu tähän?',o:[['1','Kyllä'],['0','Ei, yritän päästä mukaan'],['v','Olin, mutta tilanne on muuttunut']]});
   if(i==='0')return R('odota','Vetäydy.','Yrität päästä mukaan ilman kutsua, ja siitä syntyy katkeruus.',{why:['s'],next:['Lopeta tarjoutuminen ja neuvominen.','Syvennä sitä, minkä osaat, ja lepää.','Jos sinua ei nähdä täällä, se on tieto. Siirry eteenpäin.'],care,days:7,again:'Tuliko kutsu?'});
   if(i==='v'||ask({id:'nahdaan',q:'Nähdäänkö osaamisesi siinä yhä oikein?',o:[['1','Kyllä'],['0','Ei']]})==='0')return R('odota','Tarkista kutsu.','Kun rooli tai tilanne muuttuu, tunnustus pitää tarkistaa uudelleen.',{why:['s'],next:['Älä tee enempää todistaaksesi osaamistasi.','Odota, että sinut kutsutaan uudelleen. Jos ei kutsuta, sekin on vastaus.'],care,days:7,again:'Kutsuttiinko sinut uudelleen?'});
   if(voima()==='0')return lepo('Sinussa ei ole tasaista työvoimaa, joten lepo kuuluu tapaasi tehdä työtä.');
   const r=auth();return r.s==='odota'?wait(r):r.s==='ei'?no(r,'Päästä irti.',['Kutsu oli oikea, mutta se ei ole enää sinulle. Saat lähteä.']):go(r,'Jatka.',['Ohjaa, älä tee kaikkea itse.','Työskentele lyhyissä jaksoissa.'])}
  if(paikka()==='0')return huonoP();
  if(ask({id:'yksin',q:'Oletko ollut viime päivinä tarpeeksi yksin?',o:[['1','Kyllä'],['0','En']]})==='0')return R('lepaa','Ole ensin yksin.','Kannat muiden energiaa, ja siksi asia tuntuu jumilta.',{why:['s'],next:['Ota joka päivä hetki ilman muita, varsinkin ennen nukkumaanmenoa.','Katso asiaa vasta sen jälkeen.'],care,days:2});
  const r=auth();return r.s==='odota'?wait(r):r.s==='ei'?no(r,'Päästä irti.',noN()):go(r,'Jatka.',['Etene omalla rytmilläsi. Tasaista tahtia ei tarvita.'])}

 /* ---------- ihminen ---------- */
 if(has('solar')&&ask({id:'valta',q:'Välttelenkö totuutta, jotta hän ei suutu?',o:[['1','Kyllä'],['0','En']]})==='1')care=['solar'];
 const puhu=n=>{const r=auth();return r.s==='odota'?R('odota','Älä puhu vielä.',r.t,{why:['a'],next:r.n||[],care,days:r.d||1}):r.s==='ei'?R('ei','Jätä se nyt.',r.t,{why:['a'],next:['Et ole velkaa tätä keskustelua juuri nyt.'],care,days:7}):R('etene','Ota asia puheeksi.',r.t,{why:['a','s'],next:n,care,days:3})};
 if(T==='manifestoija')return kerrottu('Tietääkö hän, mitä aiot tai miksi vetäydyit?','Hiljaisuutesi voi näyttää muille epäilyttävältä.')==='0'?kerro('Läheiset ja työkaverit tarvitsevat tiedon, jotta heillä on turvallinen olo.'):puhu(['Sano asia suoraan ja lyhyesti.','Älä jää väittelemään.']);
 if(T==='mg'&&kerrottu('Tietääkö hän, mihin suuntaan olet menossa?')==='0')return kerro('Vaihdat suuntaa nopeasti, eikä hän pysy mukana ilman tietoa.');
 if(SAC.includes(T)){if(ask({id:'vaste',q:'Onko hän kysynyt sinulta jotain tai tullut vastaan?',o:[['1','Kyllä'],['0','Ei']]})==='0')return R('odota','Odota vastetta.','Sinulla ei ole vielä mitään, mihin vastata.',{why:['s'],next:['Pyydä häntä kysymään sinulta kyllä–ei-kysymyksiä.','Vastaa sillä, mitä kehosi sanoo ensimmäisenä.'],care,days:3,again:'Onko hän kysynyt sinulta jotain?'});
  return puhu(['Vastaa siihen, mitä hän kysyi.','Pyydä kyllä–ei-kysymyksiä. Ne auttavat teitä molempia.'])}
 if(T==='projektori')return ask({id:'pyysi',q:'Pyysikö hän näkemystäsi?',o:[['1','Kyllä'],['0','Ei']]})==='0'?R('odota','Älä neuvo vielä.','Näet hänet tarkasti, mutta pyytämätön neuvo tuntuu tunkeutumiselta.',{why:['s'],next:['Pidä näkemyksesi itselläsi, kunnes hän kysyy.','Jos hän ei näe sinua, älä tavoittele sitä häneltä.'],care,days:3,again:'Kysyikö hän näkemystäsi?'}):puhu(['Kerro, mitä näet. Vastaa vain siihen, mitä hän kysyi.']);
 if(ask({id:'kenen',q:'Milloin tunnet tämän?',o:[['o','Myös yksin ollessani'],['h','Vain hänen seurassaan']]})==='h')return R('lepaa','Ole ensin yksin.','Peilaat häntä. Tunne voi olla hänen, ei sinun.',{why:['s'],next:['Ota etäisyyttä ja katso, mitä jää jäljelle.','Puhu vasta, kun tiedät, mikä tunteesta on sinun.'],care,days:2});
 if(paikka()==='0')return huonoP();
 return puhu(['Kerro, mitä huomaat. Sitä ei tarvitse puolustella.'])}

const run=x=>{try{return{r:flow(x)}}catch(e){if(e&&e.q)return{q:e.q};throw e}};
const M={KIND,PN,run};if(typeof module!=='undefined'&&module.exports)module.exports=M;else root.RATKO=M;
})(typeof window!=='undefined'?window:globalThis);
