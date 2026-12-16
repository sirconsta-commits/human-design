// Puheentunnistus
window.Mic=(function(){let d=null,off=false,on=null;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const inClaude=()=>!!(window.claude&&claude.use);
 async function init(){if(inClaude())d=await claude.use('dictation').catch(()=>null);return has()}
 const has=()=>!off&&(inClaude()?!!d:!!SR);
 function start(onText,onEnd,onFail){if(on){on();return}
  if(d){const u=[d.onFinal(({text})=>onText(text)),d.onState(({state})=>{if(state==='idle'){u.forEach(f=>f());on=null;onEnd()}})];on=()=>d.stop();d.start({language:'fi'}).catch(e=>{if(e.code==='unavailable'||e.code==='not_granted')off=true;onFail(e.code==='unavailable'?'Suomenkielinen sanelu ei ole käytössä täällä. Käytä näppäimistön mikrofonia.':e.code==='not_granted'?'Mikrofonia ei sallittu.':'Sanelu ei käynnistynyt.')});return}
  const r=new SR();r.lang='fi-FI';r.continuous=true;r.interimResults=false;r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)onText((e.results[i][0].transcript||''))};r.onerror=e=>{if(e.error!=='no-speech'&&e.error!=='aborted')onFail('Sanelu ei toiminut. Käytä näppäimistön mikrofonia.')};r.onend=()=>{on=null;onEnd()};on=()=>r.stop();try{r.start()}catch(e){on=null;onFail('Sanelu ei käynnistynyt.')}}
 return{init,has,start,stop:()=>on&&on(),get on(){return!!on}}
})();
