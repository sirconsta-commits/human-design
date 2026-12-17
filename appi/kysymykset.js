/* Kirjaston kysymyshaku: kiinteät kysymykset, joilla jokaisella on yksi tarkistettu kohta kartalla.
   Kohdat: Jovian Archive (keskukset, auktoriteetti, strategia, määrittyneisyys, risti, profiili, ympäristö). */
(function(root){
const L=[
['valinta','Miten teen valinnan?','valin valit valik vaihtoeht paatos paatok paatt paata paatty kumpi kumman kumpa kannatta suostu auktoriteet kylla harkits harkit jahkai'],
['heti','Voinko päättää heti?','heti valin valit paatos paatok paatt paata paatty odot hetkessa hetken spontaan'],
['aloitus','Milloin voin aloittaa?','aloit aloitt aloita alkaa alottaa alota toimia toimin ryhty ryhdy kaynnist strategi informoi kerro kertoa kerron kutsu kutsut kutsua odot ajoit vastust'],
['aura','Miten muut kokevat minut?','aura aurani aurasta valtell koke kokev nakev nakee naytta naytan vaikutel vaikutan vaikutus ensivaikut vastust torju valttelev'],
['tie','Mistä tiedän olevani oikealla tiellä?','tiella tieta polul polku tunnusmerk tie onnistu tyytyvai rauha rauhas yllatt yllaty'],
['merkki','Miksi olen vihainen, turhautunut, katkera tai pettynyt?','viha vihai vihas suutu suutt kiuk raivo arty arsy turhau katker pettym petty varoitusmerk'],
['paa','Miksi mietin muiden ongelmia?','ongelm murehd murhe mietin mieti miett pohdi pohti poht ajatuk ajattel pyori inspiraat paakeskus paa'],
['ajna','Miksi minun pitää olla varma?','varma varmuu varmist epavarm epail ajna ajatuk ajattel mielipi oikeassa'],
['kurkku','Miksi haen huomiota?','huomio puhun puhua kurkku kurku esilla hiljaa'],
['g','Miksi en löydä suuntaani?','suunt suunn suunnat eksy eksyk hukassa kuka identitee paamaar rakkau rakast g'],
['sydan','Miksi todistelen arvoani?','arvo arvoni arvott arvoton todist todistel itsetun itsetunt kelpaa riittav riittam lupaa lupaan lupau suorit sydan ego tahdonvoim'],
['sakraali','Miksi en osaa lopettaa ajoissa?','lopett lopeta riitta riittaa levat levaa lepaa lepo lepaam vasy vasyn uupu uupum uuvu uuvuk jaksa jaksam burnout poikki loppu loppuun energia voima voimia voimat voimaton elinvoim sakraal toita ylitoi'],
['perna','Miksi en päästä irti?','irti luopu luovu ripust takert takerr kiinni roiku pelko pelk pelka pelot perna pernan pernakes turvall turvat turva vaisto intuit'],
['solar','Miksi vältän riitaa?','riita riida riitaa riitel riidel riito riido ristirii konflik totuu miellyt valtan valttel valtta kilt solar plexus pleksus'],
['juuri','Miksi minulla on aina kiire?','kiire kiiru kiireh kiireinen hopu hoppu hosu paine stress juuri juurikes hata'],
['mieliala','Miksi mielialani vaihtelee?','mielial tunte tunteet tunne tunneaal aalto aallo ailaht vaihtel herkk solar plexus pleksus'],
['toinen','Miksi kaipaan toista ihmistä?','kaipa kaipu ikav yksin yksina vajaa vajav maarittyn jakautu split'],
['tarkoitus','Mikä on tarkoitukseni?','tarkoit inkarnaat risti ristin kutsumu kutsumus elamantehta tehtav'],
['rooli','Mikä on roolini?','rooli profiil opin oppia oppimi opi'],
['paikka','Millainen paikka sopii minulle?','paikka paika paikas ymparist asua asun asuin koti kodi kotini viihdy viihty']
].map(([id,q,w])=>({id,q,w:w.split(' ')}));
const ST=new Set('miten miks miksi mika mita mitka milloin kuinka missa minne mihin mista millainen millaisen minkalainen minkalaisen minkalaisessa millaisessa onko olenko oon olen ole oo olla olevani ollut on en ei et ma mina minun mun minulla mulla minua mua minut minusta musta minulle mulle minulta multa minuun teen teenko tehda tekee tekemaan tekeminen tekemisen tekemisesta tekisin pitaa pitaisi pitaisiko pitaako pitanyt taytyy voin voinko voi voiko saa saan saanko osaa osaan osata pysty pystyn pystyy haluan halua haluaisin taas nyt niin ja tai vai etta se sen siita sita ne tama taman tata tassa jos kun kuin jotain jokin mitaan koskaan usein yleensa tunnen tuntuu tuntea tuntuuko paasta paasen tanaan sitten vain viela jo edes vaikka kanssa kautta tiedan tieda tietaa loyda loydan loytaa loydy haen hakea sopii sopiva sopisi minkä minka kai ehka vaan siis pidan pida onkohan miksiköhän itse itseni ajoissa oma omat omaa sanoa sanon sanonko kenelle minussa minusta annan menossa paase paasta paastaminen paastamaan vai kahden valissa valilla auttaa saisin tulla tulen tulee kay kaynyt kuinkahan mua'.split(' '));
/* yleiset sanat: eivät ratkaise kysymystä, mutta eivät myöskään estä osumaa */
const SOFT=[['oike',['tie','valinta']],['muut',['aura','paa']],['muide',['paa','aura']],['muita',['aura','paa']],['toist',['toinen','aura']],['toise',['toinen','aura']],['toine',['toinen','aura']],['ihmis',['aura','toinen']],['aina',[]],['liian',[]],['liika',['sakraali']],['paljon',[]],['helpo',[]],['nopea',['heti']],['keskus',[]],['jatkuva',[]],['hyva',[]],['parem',[]],['asia',[]],['elama',['tarkoitus']],['kaikki',[]],['kaikk',[]],['tosi',[]],['vaike',[]],['iso',[]],['kauan',['heti']],['toimee',[]],['muihi',['aura']],['muill',['aura']],['parha',[]],['kova',[]],['ihan',[]],['usein',[]],['koko',[]],['uskal',[]],['asioit',[]],['vaihtoeh',['valinta']],['illa',[]],['aamu',[]],['viime',[]],['lahi',[]],['todella',[]]];
const NOW=/\b(heti|hetke|hetki|odot|nope|spontaan|kauan)/;
/* näihin haku ei ehdota mitään */
const OFF=t=>/\b(itsemurh|itsari|kuole|kuolla|kuoll|kuolem|tappaa|tapan|tappaisin|viilt|elaa\b)/.test(t)||/\belam/.test(t)&&/\b(lopet|lopett|paatta|paatan|jaksa)/.test(t);
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const ALL=[...new Set(L.flatMap(x=>x.w))].sort((a,b)=>b.length-a.length),EX=new Set(['g','paa','ego','aura','risti','juuri','tunne','alkaa','tie','loppu','opi','kuka','poikki']);
const hit=t=>{const s=ALL.find(w=>EX.has(w)?t===w:t.startsWith(w));return s?L.filter(x=>x.w.includes(s)).map(x=>x.id):null};
const near1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1};
/* palauttaa {exact, near}: exact = kaikki merkitsevät sanat tunnistettiin */
function find(q){const s=norm(q).trim(),E={exact:[],near:[]};if(!s||OFF(s)||/\d/.test(s))return E;
 let T=s.split(/[^a-z0-9]+/).filter(Boolean);const same=L.filter(x=>norm(x.q).replace(/[^a-z ]/g,'')===s.replace(/[^a-z ]/g,''));if(same.length)return{exact:same.map(x=>x.id),near:[]};
 if(T.length>1)T=T.filter(t=>t!=='juuri');const last=T[T.length-1];T=T.filter(t=>!ST.has(t));
 const soft=[],hard=[];T.forEach(t=>{const h=hit(t);if(h){hard.push(h);return}const f=SOFT.find(x=>t.startsWith(x[0]));f?soft.push(f[1]):hard.push({t})});
 if(!hard.length){const ids=[...new Set(soft.flat())];return{exact:[],near:ids}}
 const ok=hard.filter(Array.isArray),un=hard.filter(x=>!Array.isArray(x));
 const inter=ok.length?L.map(x=>x.id).filter(i=>ok.every(h=>h.includes(i))).filter((i,_,A)=>NOW.test(s)?!(i==='valinta'&&A.includes('heti')):i!=='heti'):[],uni=[...new Set(ok.flat())];
 if(!un.length)return inter.length?{exact:inter,near:[]}:{exact:[],near:uni};
 const g=un.flatMap(({t})=>{const P=t===last&&t.length>=3?L.filter(x=>x.w.some(w=>w.startsWith(t))).map(x=>x.id):[];if(P.length)return P;return t.length>=5?L.filter(x=>x.w.some(w=>w.length>=5&&near1(t.slice(0,w.length),w))).map(x=>x.id):[]});
 return{exact:[],near:[...new Set([...inter,...uni,...g])].slice(0,6)}}
/* vastaus omalta kartalta: a otsikko, t teksti, p kohta kartalla, w miksi juuri se, cen/gat korostus, go jatko */
const AUC={emotionaalinen:'solar',sakraalinen:'sakraali',pernan:'perna',egom:'sydan',egop:'sydan',itse:'g'};
const VAL={emotionaalinen:'Anna tunneaallon tasaantua ennen kuin päätät.',sakraalinen:'Kuuntele kehosi ensimmäistä vastausta.',pernan:'Luota ensimmäiseen hiljaiseen aavistukseen.',egom:'Kuuntele, mitä sanot ääneen haluavasi.',egop:'Kysy, haluatko tätä itse.',itse:'Puhu asiasta ääneen ja kuuntele itseäsi.',mentaalinen:'Puhu asiasta luotetuille paikoissa, joissa on hyvä olla.',kuu:'Anna isolle päätökselle noin 28 päivää.'};
const HET={emotionaalinen:['Et. Odota selkeyttä.','Tunteesi kulkee aaltona, joten totuus ei näy yhdessä hetkessä.'],sakraalinen:['Kyllä, jos kehosi vastaa heti.','Kehosi vastaa heti, kyllä tai ei. Hiljaisuus tarkoittaa: ei vielä.'],pernan:['Kyllä.','Vaistosi puhuu kerran ja juuri tässä hetkessä.'],egom:['Kyllä, jos tahtosi on mukana.','Älä lupaa paineen alla tai ilman halua.'],egop:['Vasta kun tiedät, haluatko sitä.','Puhu asiasta ensin ihmisten kanssa, jotka ajattelevat parastasi.'],itse:['Vasta kun olet puhunut asiasta ääneen.','Kuulet totuutesi omasta äänestäsi.'],mentaalinen:['Et. Älä päätä kiireessä.','Päätös selkiytyy keskusteluissa eri ihmisten kanssa ja eri paikoissa.'],kuu:['Et, jos asia on iso.','Selkeytesi kypsyy noin 28 päivässä.']};
const ALO={manifestoija:['Kun olet saanut selkeyden ja kertonut.','Järjestys on: ensin auktoriteetti, sitten kertominen, viimeisenä teko.'],generaattori:['Kun jokin tulee eteesi ja kehosi vastaa kyllä.','Et aloita mielestä käsin, vaan vastaat siihen, mitä elämä tuo.'],mg:['Kun jokin tulee eteesi ja kehosi vastaa kyllä.','Kerro muille suunnastasi heti, kun olet vastannut. Etenet niin nopeasti, etteivät he muuten pysy mukana.'],projektori:['Isoissa asioissa vasta, kun sinut on tunnistettu ja kutsuttu.','Kutsun jälkeen päätät auktoriteettisi mukaan.'],heijastaja:['Isoissa asioissa vasta kuukierron jälkeen.','Katso samaa asiaa eri päivinä ja eri paikoissa.']};
const MIS={manifestoija:'Rauhasta.',generaattori:'Tyytyväisyydestä.',mg:'Tyytyväisyydestä.',projektori:'Onnistumisesta.',heijastaja:'Yllättymisestä.'};
const VAR={manifestoija:'Viha nousee, kun jokin estää sinua tai jos jätit kertomatta. Palaa auktoriteettiisi ja kerro, mitä aiot.',generaattori:'Turhautuminen kertoo, ettet kuunnellut kehosi vastausta. Tarkista, vastasitko johonkin vai aloititko itse.',mg:'Turhautuminen kertoo, ettet kuunnellut kehosi vastausta. Viha voi tulla sen päälle, kun kohtaat vastustusta.',projektori:'Katkeruus kertoo, että ohjasit ilman tunnustusta tai kutsua. Tarkista, onko sinut kutsuttu tähän.',heijastaja:'Pettymys kertoo, että iso päätös syntyi ilman kuukiertoa tai väärässä paikassa.'};
const CEN=['paa','ajna','kurkku','g','sydan','sakraali','perna','solar','juuri'];
function ans(id,c,C,vars){const T=C.T[c.type],A=C.AU[c.auth],ac=AUC[c.auth],lt=['lib','type|'+c.type],la=['lib','auth|'+c.auth];
 if(CEN.includes(id)){const e=C.CE[id],on=c.centers.includes(id),r={cen:[id],p:e.name,go:[['center',id]]};return on?{...r,a:'Avoin keskus ei selitä tätä sinulla.',t:e.name+' on kartassasi määritelty. '+e.on,w:'Tämä kysymys koskee niitä, joilla keskus on avoin.'}:{...r,a:e.name+' on sinulla avoin.',t:e.off,w:'Avoin keskus vahvistaa sen, mitä muilta tulee. Kysy itseltäsi: '+e.ask}}
 switch(id){
 case'valinta':return{a:VAL[c.auth],t:A.how,p:'Auktoriteetti: '+A.name.toLowerCase(),w:ac?C.CE[ac].name+' on keskus, josta päätöksesi tulee.':'Päätöksesi ei tule yhdestä keskuksesta, vaan ajasta, paikasta ja keskustelusta.',cen:ac?[ac]:[],go:[la,lt]};
 case'heti':{const[a,t]=HET[c.auth];return{a,t,p:'Auktoriteetti: '+A.name.toLowerCase(),w:ac?C.CE[ac].name+' on keskus, josta päätöksesi tulee.':'Auktoriteettisi tarvitsee aikaa.',cen:ac?[ac]:[],go:[la]}}
 case'aloitus':{const[a,t]=ALO[c.type];return{a,t,p:'Strategia: '+T.strategy.toLowerCase(),w:'Strategia tulee tyypistäsi, joka on '+T.name.toLowerCase()+'.',go:[lt,la]}}
 case'aura':return{a:T.aura+'.',t:T.desc,p:'Aura',w:'Aura tulee tyypistäsi, joka on '+T.name.toLowerCase()+'.',go:[lt]};
 case'tie':return{a:MIS[c.type],t:T.sig+' on tunnusmerkkisi. Se kertoo, että elät strategiasi ja auktoriteettisi mukaan.',p:'Tunnusmerkki',w:'Tunnusmerkki tulee tyypistäsi, joka on '+T.name.toLowerCase()+'.',go:[lt]};
 case'merkki':return{a:T.not+' on varoitusmerkkisi.',t:VAR[c.type],p:'Varoitusmerkki',w:'Varoitusmerkki tulee tyypistäsi, joka on '+T.name.toLowerCase()+'.',go:[lt]};
 case'mieliala':{const e=C.CE.solar,on=c.centers.includes('solar');return{a:on?'Tunteesi kulkevat aaltona.':'Tunnet myös muiden tunteet.',t:on?e.on:e.off,p:e.name,w:on?'Solar plexus on sinulla määritelty, joten aalto on oma.':'Solar plexus on sinulla avoin, joten se vahvistaa muiden tunteita.',cen:['solar'],go:[['center','solar']]}}
 case'toinen':{const n=c.groups.length,d=C.DF[n];return{a:['Peilaat muita ihmisiä.','Karttasi on yhtenäinen.','Karttasi on kahdessa osassa.','Karttasi on kolmessa osassa.','Karttasi on neljässä osassa.'][n],t:d[1],p:'Määrittyneisyys: '+d[0].toLowerCase(),w:n>1?'Toinen ihminen voi yhdistää osat.'+(c.bridges.length?' Yhdistävät portit: '+c.bridges.join(', ')+'.':''):n?'Et tarvitse toista yhdistämään karttaasi.':'Sinulla ei ole yhtään määriteltyä keskusta.',cen:c.centers,gat:c.gates,go:[['lib','def|'+n]]}}
 case'tarkoitus':{const x=C.cross(c.cross[0],c.angle);return{a:x.name+'.',t:x.theme,p:'Inkarnaatioristi',w:'Risti muodostuu neljästä portista: '+c.cross.join(', ')+'.',gat:c.cross,go:[['lib','cross|'+c.cross[0]+c.angle],...c.cross.map(g=>['gate',String(g)])]}}
 case'rooli':{const x=C.PR[c.profile];return{a:'Profiilisi on '+c.profile+', '+x[0].toLowerCase()+'.',t:x[1],p:'Profiili '+c.profile,w:'Profiili tulee tietoisen ja tiedostamattoman aurinkosi linjoista.',gat:[c.cross[0],c.cross[2]],go:[['lib','prof|'+c.profile],...[...new Set(c.profile.split('/'))].map(l=>['lib','line|'+l])]}}
 case'paikka':{const v=vars.find(x=>x.k==='ymparisto');return{a:v.val+'.',t:v.d+'.',p:'Ympäristö',w:'Ympäristö kuuluu muuttujiin. Vaihtoehtoja on kuusi, ja tämä on sinun.',go:[['lib','var|ymparisto']]}}
 }}
const K={L,find,ans,norm,OFF};root.KYS=K;if(typeof module!=='undefined')module.exports=K;
})(typeof window!=='undefined'?window:globalThis);
