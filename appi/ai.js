// Tekoäly: Claude-linkissä käyttäjän oma Claude, PWA:ssa oma API-avain
window.AI=(function(){
 let sample=null,ready=null;const KEY='suunta-ai';
 const cfg=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
 const save=c=>{try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}};
 const init=()=>ready=ready||(async()=>{if(window.claude&&claude.use)sample=await claude.use('sample').catch(()=>null);return!!sample})();
 const mode=()=>sample?'claude':cfg().key?'api':null;
 async function ask({system,messages,tools=[],onText,signal}){
  await init();const m=mode();if(!m)throw{code:'ei'};
  let ms=messages.slice(-14);while(ms.length&&ms[0].role!=='user')ms=ms.slice(1);
  if(m==='claude'){ms=ms.map((x,i)=>i?x:{role:'user',content:system+'\n\n---\nKÄYTTÄJÄN VIESTI:\n'+x.content});
   const r=await sample(ms,{onText:onText&&(({text})=>onText(text)),signal,cache:false,...(tools.length?{tools:tools.map(t=>({name:t.name,description:t.description,inputSchema:t.inputSchema,execute:t.execute}))}:{})});return r.text}
  const c=cfg();let msgs=ms.map(x=>({role:x.role,content:x.content})),out='';
  for(let n=0;n<5;n++){let r;try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:c.model||'claude-sonnet-5-5',max_tokens:2000,system,messages:msgs,...(tools.length?{tools:tools.map(t=>({name:t.name,description:t.description,input_schema:t.inputSchema}))}:{})})})}catch(e){throw{code:e.name==='AbortError'?'aborted':'verkko'}}
   if(!r.ok)throw{code:r.status===401?'avain':r.status===429?'rate_limited':'palvelu',status:r.status};
   const j=await r.json();out+=j.content.filter(b=>b.type==='text').map(b=>b.text).join('');onText&&onText(out);
   const use=j.content.filter(b=>b.type==='tool_use');if(j.stop_reason!=='tool_use'||!use.length)break;
   const res=[];for(const u of use){let o;try{o=await tools.find(t=>t.name===u.name).execute(u.input)}catch(e){o='Virhe: '+(e.message||e)}res.push({type:'tool_result',tool_use_id:u.id,content:typeof o==='string'?o:JSON.stringify(o)})}
   msgs=[...msgs,{role:'assistant',content:j.content},{role:'user',content:res}];if(out)out+='\n\n'}
  return out}
 const err=e=>({not_granted:'Et antanut lupaa käyttää tekoälyä. Voit sallia sen sivun käyttöoikeuksista.',rate_limited:'Käyttöraja tuli vastaan. Yritä hetken päästä uudelleen.',avain:'API-avain ei kelpaa. Tarkista se asetuksista.',verkko:'Yhteys ei toimi. Tarkista netti ja yritä uudelleen.',aborted:''})[e&&e.code]??'Vastaus ei onnistunut. Yritä uudelleen.';
 return{init,mode,ask,cfg,save,err}
})();
// Puheentunnistus
window.Mic=(function(){let d=null,off=false,on=null;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const inClaude=()=>!!(window.claude&&claude.use);
 async function init(){if(inClaude())d=await claude.use('dictation').catch(()=>null);return has()}
 const has=()=>!off&&(inClaude()?!!d:!!SR);
 function start(onText,onEnd,onFail){if(on){on();return}
  if(d){const u=[d.onFinal(({text})=>onText(text)),d.onState(({state})=>{if(state==='idle'){u.forEach(f=>f());on=null;onEnd()}})];on=()=>d.stop();d.start({language:'fi'}).catch(e=>{if(e.code==='unavailable'||e.code==='not_granted')off=true;onFail(e.code==='unavailable'?'Suomenkielinen sanelu ei ole käytössä täällä. Käytä näppäimistön mikrofonia.':e.code==='not_granted'?'Mikrofonia ei sallittu.':'Sanelu ei käynnistynyt.')});return}
  const r=new SR();r.lang='fi-FI';r.continuous=true;r.interimResults=false;r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)onText((e.results[i][0].transcript||''))};r.onerror=e=>{if(e.error!=='no-speech'&&e.error!=='aborted')onFail('Sanelu ei toiminut. Käytä näppäimistön mikrofonia.')};r.onend=()=>{on=null;onEnd()};on=()=>r.stop();try{r.start()}catch(e){on=null;onFail('Sanelu ei käynnistynyt.')}}
 return{init,has,start,stop:()=>on&&on(),get on(){return!!on}}
})();
