import {firebaseConfig as cfg} from './firebase-config.js';
const ok=!!cfg.projectId&&!String(cfg.projectId).startsWith('PASTE');
const $=s=>document.querySelector(s);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let dev=get('wbp-dev');if(!dev){dev=Math.random().toString(36).slice(2)+Date.now().toString(36);put('wbp-dev',dev)}
let code=get('wbp-code')||'',status='st_ok',F,db,ref,unsub,timer;

function renderSync(){
  const el=$('#sync');if(!el)return;
  let h='<h2>'+t('syncT')+'</h2>';
  if(!ok)h+='<p class="note">'+t('syncOff')+'</p>';
  else if(!code)h+='<div class="newcat"><button class="go" id="mk">'+t('syncMk')+'</button></div><div class="newcat"><input id="code" placeholder="'+t('syncJoinPh')+'"><button class="go" id="join">'+t('syncJoin')+'</button></div>';
  else{
    const s=navigator.onLine?status:'st_off';
    h+='<p>'+t('syncOn')+'</p><code class="code">'+code+'</code><div class="newcat"><button class="go" id="copy">'+t('syncCopy')+'</button><button class="go ghost" id="stop">'+t('syncStop')+'</button></div><p class="note">'+t(s)+'. '+t('syncWarn')+'</p>';
  }
  el.innerHTML=h;
}
window.renderSync=renderSync;

function connect(c){
  code=c;put('wbp-code',c);ref=F.doc(db,'weddings',c);if(unsub)unsub();
  status='st_wait';
  unsub=F.onSnapshot(ref,snap=>{
    status=snap.metadata.hasPendingWrites?'st_wait':'st_ok';
    if(!snap.exists()){push();return}
    const d=snap.data();
    if(d.by!==dev){
      if(d.t>(S.t||0))applyRemote(JSON.parse(d.data));
      else if(d.t<(S.t||0))push();
    }
    renderSync();
  },()=>{status='st_err';renderSync()});
  renderSync();
}
function push(){
  if(!ref)return;
  status='st_wait';renderSync();clearTimeout(timer);
  timer=setTimeout(async()=>{
    S.t=S.t||Date.now();
    try{await F.setDoc(ref,{data:JSON.stringify(S),t:S.t,by:dev});status='st_ok'}catch(e){status='st_err'}
    renderSync();
  },600);
}
window.syncPush=push;

async function boot(){
  if(!ok||db)return;
  try{
    const [A,FS]=await Promise.all([import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js')]);
    F=FS;const app=A.initializeApp(cfg);
    try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache()})}catch(e){db=F.getFirestore(app)}
    if(code)connect(code);
  }catch(e){status='st_err';renderSync()}
}

$('#sync').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!db)return;
  if(b.id==='mk'){const a=new Uint8Array(16);crypto.getRandomValues(a);connect([...a].map(x=>x.toString(16).padStart(2,'0')).join(''))}
  else if(b.id==='join'){const v=$('#code').value.trim().toLowerCase();if(!/^[a-f0-9]{32}$/.test(v)){alert(t('badcode'));return}connect(v)}
  else if(b.id==='copy'){try{navigator.clipboard.writeText(code)}catch(err){}b.textContent=t('copied');setTimeout(renderSync,1200)}
  else if(b.id==='stop'){if(unsub)unsub();ref=null;code='';put('wbp-code',null);renderSync()}
});
addEventListener('online',()=>{boot();renderSync()});
addEventListener('offline',renderSync);
renderSync();
boot();
