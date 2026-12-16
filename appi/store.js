// Tallennus: Claude-linkissä yksityinen tietokanta, muuten laitteen muisti
window.Store=(function(){
 const K='suunta1';let M=new Map(),dirty=new Set(),gone=new Set(),uid=null,col=null,active=null,subs=[],mode='laite',ok=false,ro=false;
 const emit=()=>subs.forEach(f=>f());
 const persist=()=>{try{localStorage.setItem(K,JSON.stringify({uid,active,dirty:[...dirty],gone:[...gone],items:[...M.values()]}))}catch(e){}};
 try{const s=JSON.parse(localStorage.getItem(K)||'null');if(s){uid=s.uid||null;active=s.active||null;dirty=new Set(s.dirty||[]);gone=new Set(s.gone||[]);M=new Map((s.items||[]).map(i=>[i.id,i]))}}catch(e){}
 const q={};// yksi kirjoitus kerrallaan per kohde
 const push=id=>{if(!col)return;q[id]=(q[id]||Promise.resolve()).then(async()=>{try{if(gone.has(id)){await col.doc(id).delete();gone.delete(id)}else if(dirty.has(id)&&M.has(id)){const v=M.get(id);await col.doc(id).set(JSON.parse(JSON.stringify(v)));if(M.get(id)===v)dirty.delete(id)}ok=true;persist()}catch(e){if(!ok&&e&&e.code==='invalid_argument'){ro=true;mode='laite';col=null;persist();emit();return}if(window.onStoreError)onStoreError(e)}})};
 const put=i=>{i={...i,u:Date.now()};if(i.kind!=='me'&&!i.p)i.p=active;M.set(i.id,i);dirty.add(i.id);gone.delete(i.id);persist();push(i.id);return i};
 const del=id=>{M.delete(id);dirty.delete(id);gone.add(id);persist();push(id)};
 async function connect(){if(!window.claude||!claude.use)return false;
  const t=new Promise(r=>setTimeout(()=>r('t'),10000));
  const job=(async()=>{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return false;const id=await user.id();if(!id)return false;if(user.can&&await user.can('data.write')===false)return false;
   if(uid&&uid!==id){M=new Map([...M].filter(([k])=>dirty.has(k)));active=null}uid=id;const c=db.collection('data/users/'+id);
   return await new Promise(res=>{c.onSnapshot(s=>{if(ro)return;if(s.metadata&&s.metadata.fromCache&&!s.docs.length)return;const n=new Map();s.docs.forEach(d=>{const v=d.data();if(v&&v.kind)n.set(d.id,{...v,id:d.id})});
     dirty.forEach(k=>{if(M.has(k))n.set(k,M.get(k))});gone.forEach(k=>n.delete(k));M=n;const first=!col;col=c;mode='tili';persist();if(first){[...dirty,...gone].forEach(push);res(true)}else emit()},()=>res(false))})})().catch(()=>false);
  const r=await Promise.race([job,t]);if(r==='t')job.then(ok=>ok&&emit());return r===true}
 return{put,del,get:id=>M.get(id),list:(k,all)=>[...M.values()].filter(i=>i.kind===k&&(all||k==='me'||i.p===active)).sort((a,b)=>(b.t||0)-(a.t||0)),
  get active(){return active},setActive(a){active=a;persist()},get mode(){return mode},on:f=>subs.push(f),connect,
  dump:()=>({app:'suunta',v:1,items:[...M.values()].filter(i=>i.id===active||i.p===active)}),
  load(d){if(!d||d.app!=='suunta'||!Array.isArray(d.items))throw Error('x');const me=d.items.find(i=>i.kind==='me'&&i.birth);if(!me)throw Error('x');d.items.forEach(i=>{if(i&&typeof i.id==='string'&&i.kind)put(i)});active=me.id;persist()},
  wipe(){const a=active;[...M.values()].filter(i=>i.id===a||i.p===a).forEach(i=>del(i.id));active=null;persist()}}
})();
