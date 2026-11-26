const COLORS=['#0e4a47','#c98f17','#b4476b','#4f7cac','#7a5ea8','#3d8b6e','#d0663a','#6b7a2e'];
const T={
km:{title:'ថវិកាអាពាហ៍ពិពាហ៍របស់យើង',budget:'ថវិកាសរុប ($)',guests:'ចំនួនភ្ញៀវ',total:'សរុបដែលបានជ្រើស',left:'នៅសល់ដើម្បីចំណាយ',over:'លើសថវិកា',perguest:'ថ្លៃក្នុងមួយភ្ញៀវ',unspent:'មិនទាន់ចំណាយ',where:'ថវិកាចំណាយលើអ្វីខ្លះ',pick:'ជ្រើសរើសជម្រើសរបស់អ្នក',empty:'បន្ថែមប្រភេទដើម្បីចាប់ផ្តើម',newcat:'ប្រភេទថ្មី ឧ. សំបុត្រអញ្ជើញ',addcat:'បន្ថែមប្រភេទ',note:'ទិន្នន័យត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះដោយស្វ័យប្រវត្តិ។ ប្រើកូដសមកាលកម្មដើម្បីឱ្យឧបករណ៍ផ្សេងទៀតមានទិន្នន័យដូចគ្នា។',cname:'ឈ្មោះជម្រើស',amt:'ចំនួនទឹកប្រាក់',fixed:'តម្លៃថេរ',person:'ក្នុងមួយនាក់',hour:'ក្នុងមួយម៉ោង',day:'ក្នុងមួយថ្ងៃ',hours:'ម៉ោង',days:'ថ្ងៃ',addch:'បន្ថែមជម្រើស',hi:'ថ្លៃបំផុត',lo:'ថោកបំផុត',sel:'ជ្រើស',del:'លុប',share:'ចំណែកថវិកាតាមប្រភេទ',how:'របៀបគិតថ្លៃ',gu:'នាក់',syncT:'ទិន្នន័យដូចគ្នាលើគ្រប់ឧបករណ៍',syncOff:'មុខងារសមកាលកម្មមិនទាន់បើកទេ។ សូមធ្វើតាមឯកសារ SYNC-SETUP.md ដើម្បីបើក។',syncMk:'បង្កើតកូដសមកាលកម្ម',syncJoinPh:'បិទភ្ជាប់កូដពីឧបករណ៍ផ្សេង',syncJoin:'ភ្ជាប់',syncOn:'កំពុងសមកាលកម្មជាមួយគ្រប់ឧបករណ៍ដែលប្រើកូដនេះ៖',syncCopy:'ចម្លងកូដ',syncStop:'ផ្តាច់',syncWarn:'រក្សាកូដនេះជាសម្ងាត់។ អ្នកណាមានកូដអាចមើល និងកែថវិការបស់អ្នកបាន។',st_ok:'បានសមកាលកម្មរួច',st_wait:'កំពុងសមកាលកម្ម…',st_off:'គ្មានអ៊ីនធឺណិត នឹងសមកាលកម្មពេលមានអ៊ីនធឺណិត',st_err:'មានបញ្ហាក្នុងការសមកាលកម្ម សូមពិនិត្យអ៊ីនធឺណិត និងការកំណត់',copied:'បានចម្លង',clear:'លុបទិន្នន័យទាំងអស់ ហើយចាប់ផ្តើមថ្មី',confirm:'លុបទិន្នន័យទាំងអស់មែនទេ?',install:'ដំឡើងកម្មវិធី',badcode:'កូដនេះមិនត្រឹមត្រូវទេ',todoT:'បញ្ជីការងារត្រូវធ្វើ',ttext:'ការងារថ្មី ឧ. កក់អ្នកថតរូប',tdue:'ថ្ងៃកំណត់',tadd:'បន្ថែមការងារ',tdone:'បានធ្វើរួច {a} ក្នុងចំណោម {b}',late:'ហួសកាលកំណត់',tempty:'មិនទាន់មានការងារទេ។ បន្ថែមការងារដំបូងរបស់អ្នក។',tabBudget:'ថវិកា',tabTodo:'ការងារត្រូវធ្វើ',tabSet:'ការកំណត់',bkT:'បម្រុងទុក និងស្តារទិន្នន័យ',bkInfo:'ទាញយកឯកសារបម្រុងទុក ហើយរក្សាទុកក្នុងទូរស័ព្ទ កុំព្យូទ័រ ឬ Google Drive របស់អ្នក។ ប្រសិនបើមានបញ្ហា អ្នកអាចស្តារទិន្នន័យពីឯកសារនោះវិញ។',bkDl:'ទាញយកឯកសារបម្រុងទុក',bkRs:'ស្តារពីឯកសារ',bkLast:'ទាញយកចុងក្រោយ៖',bkNever:'មិនទាន់ទាញយកទេ',bkSafe:'ច្បាប់ចម្លងសុវត្ថិភាពនៅលើឧបករណ៍នេះ',bkNone:'មិនទាន់មានច្បាប់ចម្លងទេ។ កម្មវិធីនឹងរក្សាទុកដោយស្វ័យប្រវត្តិពេលអ្នកកែប្រែ។',bkUse:'ស្តារ',bkCats:'ប្រភេទ',bkTasks:'ការងារ',bk_auto:'ស្វ័យប្រវត្តិ',bk_sync:'មុនទទួលទិន្នន័យពីឧបករណ៍ផ្សេង',bk_restore:'មុនការស្តារ',bk_clear:'មុនការលុបទិន្នន័យ',rconfirm:'ជំនួសទិន្នន័យបច្ចុប្បន្នដោយទិន្នន័យនេះមែនទេ? ទិន្នន័យបច្ចុប្បន្នត្រូវបានរក្សាទុកជាច្បាប់ចម្លងសុវត្ថិភាពជាមុន។',rbad:'ឯកសារនេះមិនមែនជាឯកសារបម្រុងទុករបស់កម្មវិធីនេះ ឬមានបញ្ហា។',recovered:'ទិន្នន័យដែលបានរក្សាទុកមានបញ្ហា ដូច្នេះបានស្តារពីច្បាប់ចម្លងសុវត្ថិភាពចុងក្រោយ។'},
en:{title:'Our wedding budget',budget:'Total budget ($)',guests:'Guests',total:'Selected total',left:'Left to spend',over:'Over budget by',perguest:'Cost per guest',unspent:'Unspent',where:'Where the money goes',pick:'Pick your options',empty:'Add a category to start.',newcat:'New category, e.g. Invitations',addcat:'Add category',note:'Your data is saved on this device automatically. Use a sync code to share the same data with other devices.',cname:'Choice name',amt:'Amount',fixed:'Fixed price',person:'Per person',hour:'Per hour',day:'Per day',hours:'Hours',days:'Days',addch:'Add choice',hi:'Highest',lo:'Lowest',sel:'Select',del:'Delete',share:'Share of budget per category',how:'How they charge',gu:'guests',syncT:'Same data on all devices',syncOff:'Sync is not set up yet. Follow SYNC-SETUP.md to turn it on.',syncMk:'Create sync code',syncJoinPh:'Paste a code from another device',syncJoin:'Connect',syncOn:'Syncing with every device that uses this code:',syncCopy:'Copy code',syncStop:'Disconnect',syncWarn:'Keep this code private. Anyone with it can see and edit your budget.',st_ok:'Synced',st_wait:'Syncing…',st_off:'Offline, will sync when you are back online',st_err:'Sync problem, check your connection and setup',copied:'Copied',clear:'Clear all data and start fresh',confirm:'Clear all data?',install:'Install app',badcode:'That code does not look right.',todoT:'To-do list',ttext:'New task, e.g. Book photographer',tdue:'Due date',tadd:'Add task',tdone:'{a} of {b} done',late:'Overdue',tempty:'No tasks yet. Add your first one.',tabBudget:'Budget',tabTodo:'To-do list',tabSet:'Settings',bkT:'Backup and restore',bkInfo:'Download a backup file and keep it on your phone, computer or Google Drive. If anything goes wrong, restore your data from that file.',bkDl:'Download backup file',bkRs:'Restore from file',bkLast:'Last file backup:',bkNever:'none yet',bkSafe:'Safety copies on this device',bkNone:'No copies yet. The app saves one automatically as you make changes.',bkUse:'Restore',bkCats:'categories',bkTasks:'tasks',bk_auto:'Automatic',bk_sync:'Before data from another device',bk_restore:'Before a restore',bk_clear:'Before clearing data',rconfirm:'Replace your current data with this one? Your current data is saved as a safety copy first.',rbad:'This is not a backup file from this app, or it is damaged.',recovered:'Your saved data had a problem, so the latest safety copy was restored.'}
};
let L=(()=>{try{return localStorage.getItem('wbp-lang')||'km'}catch(e){return 'km'}})(),n=100;
const uid=()=>++n,t=k=>T[L][k],N=(en,km)=>({en,km}),nm=x=>typeof x==='string'?x:x[L];
const ch=(name,amt,type,qty,sel)=>({id:uid(),name,amt,type,qty,sel});
const day=k=>{const d=new Date();d.setDate(d.getDate()+k);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const td=(en,km,done,due)=>({id:uid(),text:N(en,km),done,due});
const DEMO={budget:12000,guests:150,todo:[td('Book event place','កក់ទីកន្លែងរៀបការ',true,day(-20)),td('Choose decoration','ជ្រើសរើសការតុបតែង',false,day(5)),td('Confirm photographer','បញ្ជាក់ជាមួយអ្នកថតរូប',false,day(-2)),td('Send invitations','ផ្ញើសំបុត្រអញ្ជើញ',false,day(14)),td('Fit wedding outfits','សាកល្បងសម្លៀកបំពាក់អាពាហ៍ពិពាហ៍',false,day(30)),td('Confirm final guest count','បញ្ជាក់ចំនួនភ្ញៀវចុងក្រោយ',false,day(45))],cats:[
 {id:uid(),name:N('Event place','ទីកន្លែងរៀបការ'),choices:[ch(N('Garden Hall','សាលសួនច្បារ'),4200,'fixed',1,true),ch(N('Riverside Pavilion','សាលាមាត់ទន្លេ'),3100,'fixed',1,false),ch(N('Grand Ballroom','សាលធំ'),6500,'fixed',1,false)]},
 {id:uid(),name:N('Catering','ម្ហូបអាហារ'),choices:[ch(N('Set menu','ម៉ឺនុយកំណត់'),18,'person',1,true),ch(N('Buffet','ប៊ូហ្វេ'),14,'person',1,false)]},
 {id:uid(),name:N('Decoration','ការតុបតែង'),choices:[ch(N('Classic flowers','ផ្កាបែបបុរាណ'),1800,'fixed',1,true),ch(N('Modern lights','ភ្លើងទំនើប'),1200,'fixed',1,false),ch(N('Full theme','ធីមពេញលេញ'),3400,'fixed',1,false)]},
 {id:uid(),name:N('Make-up','ការផាត់មុខ'),choices:[ch(N('Studio A','ហាង A'),350,'fixed',1,true),ch(N('Artist B','ជាងផាត់មុខ B'),60,'hour',6,false)]},
 {id:uid(),name:N('Praying team','ក្រុមសូត្រមន្ត'),choices:[ch(N('Local team','ក្រុមក្នុងស្រុក'),300,'fixed',1,true),ch(N('Senior team','ក្រុមមានបទពិសោធន៍'),520,'fixed',1,false)]},
 {id:uid(),name:N('Photography','ថតរូប'),choices:[ch(N('Photo only','ថតរូបតែប៉ុណ្ណោះ'),900,'fixed',1,false),ch(N('Photo and video','ថតរូប និងវីដេអូ'),1200,'day',1,true)]}
]};
function okN(x){return typeof x==='string'||(!!x&&typeof x.en==='string'&&typeof x.km==='string')}
function valid(d){
  return !!d&&typeof d==='object'&&Array.isArray(d.cats)&&Number.isFinite(+d.budget)&&Number.isFinite(+d.guests)
   &&d.cats.every(k=>k&&okN(k.name)&&Array.isArray(k.choices)&&k.choices.every(c=>c&&c.id!==undefined&&okN(c.name)&&Number.isFinite(c.amt)&&Number.isFinite(c.qty)&&['fixed','person','hour','day'].includes(c.type)))
   &&(d.todo===undefined||(Array.isArray(d.todo)&&d.todo.every(x=>x&&x.id!==undefined&&okN(x.text)&&typeof x.done==='boolean'&&(x.due===undefined||typeof x.due==='string'))));
}
function snaps(){try{return JSON.parse(localStorage.getItem('wbp-snaps'))||[]}catch(e){return []}}
function snap(why){
  try{
    const cur=JSON.stringify(S),a=snaps();
    if(a[0]&&JSON.stringify(a[0].data)===cur)return;
    a.unshift({at:Date.now(),why,data:JSON.parse(cur)});
    let k=0;localStorage.setItem('wbp-snaps',JSON.stringify(a.filter(x=>x.why!=='auto'||++k<=3).slice(0,8)));
  }catch(e){}
  if($('#backup'))renderBackup();
}
function autoSnap(){if(!snaps().some(x=>x.why==='auto'&&Date.now()-x.at<30*60000))snap('auto')}
let recovered=false;
function load(){
  const use=s=>{try{const d=JSON.parse(s);if(valid(d)){n=Math.max(n,d.n||0);d.todo=d.todo||[];return d}}catch(e){}return null};
  let raw=null;try{raw=localStorage.getItem('wbp-data')}catch(e){}
  const d=use(raw);if(d)return d;
  const s=snaps()[0];
  if(s){const r=use(JSON.stringify(s.data));if(r){if(raw)recovered=true;return r}}
  return DEMO;
}
function saveLocal(){S.n=n;try{localStorage.setItem('wbp-data',JSON.stringify(S))}catch(e){}}
function changed(){S.t=Date.now();saveLocal();autoSnap();render();window.syncPush&&window.syncPush()}
function applyRemote(d,why){
  if(!valid(d))return;
  snap(why||'sync');
  S=d;S.todo=S.todo||[];S.budget=+S.budget;S.guests=Math.max(1,+S.guests||1);n=Math.max(n,d.n||0);
  saveLocal();$('#budget').value=S.budget;$('#guests').value=S.guests;render();
}
let S=load();
const $=s=>document.querySelector(s);
const fmt=v=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v);
const esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const cost=c=>c.type==='fixed'?c.amt:c.type==='person'?c.amt*S.guests:c.amt*c.qty;
const detail=c=>c.type==='fixed'?t('fixed'):c.type==='person'?fmt(c.amt)+' × '+S.guests+' '+t('gu'):fmt(c.amt)+' × '+c.qty+' '+t(c.type==='hour'?'hours':'days').toLowerCase();
const selCost=k=>k.choices.filter(c=>c.sel).reduce((a,c)=>a+cost(c),0);
const col=i=>COLORS[i%COLORS.length];

function render(){
  const total=S.cats.reduce((a,k)=>a+selCost(k),0);
  const left=S.budget-total;
  $('#band').innerHTML=
   `<div><small>${t('total')}</small><span class="num">${fmt(total)}</span></div>`+
   `<div><small>${left<0?t('over'):t('left')}</small><span class="num ${left<0?'over':''}">${fmt(Math.abs(left))}</span></div>`+
   `<div><small>${t('perguest')}</small><span class="num">${fmt(total/Math.max(1,S.guests))}</span></div>`;
  const base=Math.max(S.budget,total,1);
  $('#stack').innerHTML=S.cats.map((k,i)=>`<i style="width:${selCost(k)/base*100}%;background:${col(i)}"></i>`).join('');
  $('#legend').innerHTML=S.cats.map((k,i)=>`<span><i class="dot" style="background:${col(i)}"></i>${esc(nm(k.name))}</span>`).join('')+(left>0?`<span><i class="dot" style="background:var(--soft);border:1px solid var(--line)"></i>${t('unspent')}</span>`:'');
  const order=S.cats.map((k,i)=>({k,i,v:selCost(k)})).sort((a,b)=>b.v-a.v);
  const mx=Math.max(1,order[0]?order[0].v:1);
  $('#rank').innerHTML=order.map(o=>`<div class="rk"><span>${esc(nm(o.k.name))}</span><div class="bar"><i style="width:${o.v/mx*100}%;background:${col(o.i)}"></i></div><b>${fmt(o.v)}</b></div>`).join('')||`<p class="note">${t('empty')}</p>`;
  $('#cats').innerHTML=S.cats.map((k,i)=>{
    const costs=k.choices.map(cost),hi=Math.max(...costs),lo=Math.min(...costs);
    const rows=k.choices.map(c=>{
      const v=cost(c);
      const tag=k.choices.length>1&&hi!==lo?(v===hi?`<span class="tag hi">${t('hi')}</span>`:v===lo?`<span class="tag lo">${t('lo')}</span>`:''):'';
      return `<div class="row${c.sel?' on':''}"><button class="pick" data-act="sel" data-i="${c.id}" aria-pressed="${c.sel}" aria-label="${t('sel')} ${esc(nm(c.name))}"></button><div class="nm"><span>${esc(nm(c.name))}</span><small>${detail(c)}</small></div>${tag}<b>${fmt(v)}</b><button class="x" data-act="del" data-i="${c.id}" aria-label="${t('del')} ${esc(nm(c.name))}">×</button></div>`;
    }).join('');
    return `<section class="cat" data-c="${k.id}"><div class="ch"><i class="dot" style="background:${col(i)}"></i><h3>${esc(nm(k.name))}</h3><span class="sc">${fmt(selCost(k))}</span><button class="x" data-act="delcat" aria-label="${t('del')} ${esc(nm(k.name))}">×</button></div>${rows}
    <div class="add"><input data-f="name" placeholder="${t('cname')}"><input data-f="amt" type="number" min="0" placeholder="${t('amt')}"><select data-f="type" aria-label="${t('how')}"><option value="fixed">${t('fixed')}</option><option value="person">${t('person')}</option><option value="hour">${t('hour')}</option><option value="day">${t('day')}</option></select><input data-f="qty" type="number" min="1" placeholder="${t('hours')}" style="display:none"><button class="go" data-act="add">${t('addch')}</button></div></section>`;
  }).join('');
  renderTodo();
}

const fmtDT=ms=>{try{return new Date(ms).toLocaleString(L==='km'?'km-KH':'en-GB',{dateStyle:'medium',timeStyle:'short'})}catch(e){return ''}};
function renderBackup(){
  const el=$('#backup');if(!el)return;
  let last=null;try{last=localStorage.getItem('wbp-lastbk')}catch(e){}
  const sn=snaps();
  el.innerHTML=`<h2>${t('bkT')}</h2><p class="note">${t('bkInfo')}</p><div class="newcat"><button class="go" id="bkdl">${t('bkDl')}</button><button class="go ghost" id="bkrs">${t('bkRs')}</button></div><p class="note">${t('bkLast')} ${last?fmtDT(+last):t('bkNever')}</p><h3 class="sub">${t('bkSafe')}</h3>`+
   (sn.length?sn.map((s,i)=>`<div class="row"><div class="nm"><span>${fmtDT(s.at)}</span><small>${t('bk_'+s.why)}: ${s.data.cats.length} ${t('bkCats')}, ${(s.data.todo||[]).length} ${t('bkTasks')}</small></div><button class="go ghost" data-snap="${i}">${t('bkUse')}</button></div>`).join(''):`<p class="note">${t('bkNone')}</p>`);
}
async function dlBackup(){
  const name='wedding-budget-backup-'+new Date().toISOString().slice(0,10)+'.json';
  const blob=new Blob([JSON.stringify({app:'wedding-budget-planner',version:1,exported:new Date().toISOString(),data:S},null,1)],{type:'application/json'});
  try{localStorage.setItem('wbp-lastbk',String(Date.now()))}catch(e){}
  try{
    const f=new File([blob],name,{type:'application/json'});
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});renderBackup();return}
  }catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);renderBackup();
}
const fmtD=d=>{try{return new Date(d+'T00:00').toLocaleDateString(L==='km'?'km-KH':'en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){return d}};
function renderTodo(){
  const a=S.todo,done=a.filter(x=>x.done).length;
  $('#tcount').textContent=t('tdone').replace('{a}',done).replace('{b}',a.length);
  $('#tbadge').textContent=a.length-done||'';
  $('#tbar').style.width=(a.length?done/a.length*100:0)+'%';
  const today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  const o=[...a].sort((x,y)=>x.done-y.done||(x.due||'9999').localeCompare(y.due||'9999'));
  $('#todolist').innerHTML=o.map(x=>{
    const late=!x.done&&x.due&&x.due<today;
    return `<div class="row todo${x.done?' fin':''}"><button class="chk" data-act="tgl" data-i="${x.id}" role="checkbox" aria-checked="${x.done}" aria-label="${esc(nm(x.text))}"></button><div class="nm"><span>${esc(nm(x.text))}</span>${x.due?`<small>${fmtD(x.due)}</small>`:''}</div>${late?`<span class="tag hi">${t('late')}</span>`:''}<button class="x" data-act="tdel" data-i="${x.id}" aria-label="${t('del')} ${esc(nm(x.text))}">×</button></div>`;
  }).join('')||`<p class="note">${t('tempty')}</p>`;
}

function applyLang(){
  document.documentElement.lang=L;document.title=t('title');
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('#newcat').placeholder=t('newcat');$('#ttext').placeholder=t('ttext');$('#tdue').setAttribute('aria-label',t('tdue'));
  $('#stack').setAttribute('aria-label',t('share'));
  document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
  render();renderBackup();window.renderSync&&window.renderSync();
}
$('.lang').onclick=e=>{const b=e.target.closest('[data-l]');if(b){L=b.dataset.l;try{localStorage.setItem('wbp-lang',L)}catch(err){}applyLang()}};
$('#budget').oninput=e=>{S.budget=Math.max(0,parseFloat(e.target.value)||0);changed()};
$('#guests').oninput=e=>{S.guests=Math.max(1,parseFloat(e.target.value)||1);changed()};
$('#addcat').onclick=()=>{const v=$('#newcat').value.trim();if(!v){$('#newcat').classList.add('bad');return}$('#newcat').classList.remove('bad');S.cats.push({id:uid(),name:v,choices:[]});$('#newcat').value='';changed()};
$('#cats').addEventListener('change',e=>{
  if(e.target.dataset.f!=='type')return;
  const q=e.target.closest('.add').querySelector('[data-f=qty]'),v=e.target.value;
  q.style.display=(v==='hour'||v==='day')?'':'none';q.placeholder=t(v==='hour'?'hours':'days');
});
$('#cats').addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const card=b.closest('[data-c]'),k=S.cats.find(x=>x.id==card.dataset.c),a=b.dataset.act;
  if(a==='sel'){const c=k.choices.find(x=>x.id==b.dataset.i),was=c.sel;k.choices.forEach(x=>x.sel=false);c.sel=!was}
  else if(a==='del')k.choices=k.choices.filter(x=>x.id!=b.dataset.i);
  else if(a==='delcat')S.cats=S.cats.filter(x=>x!==k);
  else if(a==='add'){
    const f=x=>card.querySelector('[data-f='+x+']'),name=f('name').value.trim(),amt=parseFloat(f('amt').value);
    f('name').classList.toggle('bad',!name);f('amt').classList.toggle('bad',!(amt>=0));
    if(!name||!(amt>=0))return;
    k.choices.push({id:uid(),name,amt,type:f('type').value,qty:Math.max(1,parseFloat(f('qty').value)||1),sel:false});
  }
  changed();
});
$('#tadd').onclick=()=>{const v=$('#ttext').value.trim();$('#ttext').classList.toggle('bad',!v);if(!v)return;S.todo.push({id:uid(),text:v,done:false,due:$('#tdue').value||''});$('#ttext').value='';$('#tdue').value='';changed()};
$('#ttext').onkeydown=e=>{if(e.key==='Enter')$('#tadd').click()};
$('#todolist').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const i=b.dataset.i;if(b.dataset.act==='tgl'){const x=S.todo.find(y=>y.id==i);x.done=!x.done}else S.todo=S.todo.filter(y=>y.id!=i);changed()});
$('#budget').value=S.budget;$('#guests').value=S.guests;
let dp;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#install').hidden=false});
$('#install').onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null;$('#install').hidden=true}};
$('#clear').onclick=()=>{if(confirm(t('confirm'))){snap('clear');S.cats=[];S.todo=[];changed()}};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
$('#backup').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='bkdl')dlBackup();
  else if(b.id==='bkrs')$('#rfile').click();
  else if(b.dataset.snap!==undefined){
    const s=snaps()[+b.dataset.snap];
    if(s&&valid(s.data)&&confirm(t('rconfirm'))){applyRemote(JSON.parse(JSON.stringify(s.data)),'restore');changed()}
  }
});
$('#rfile').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  let d;try{const o=JSON.parse(await f.text());d=o&&o.data?o.data:o}catch(err){}
  if(!valid(d)){alert(t('rbad'));return}
  if(!confirm(t('rconfirm')))return;
  applyRemote(d,'restore');changed();
};
const TABS=['budget','todo','settings'];let tab='';
function setTab(x){
  if(!TABS.includes(x))x='budget';
  tab=x;
  TABS.forEach(k=>{const on=k===x,b=$('#tab-'+k);$('#p-'+k).hidden=!on;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  try{localStorage.setItem('wbp-tab',x);history.replaceState(null,'','#'+x)}catch(e){}
}
$('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b&&b.dataset.tab!==tab){setTab(b.dataset.tab);scrollTo(0,0)}});
$('.tabs').addEventListener('keydown',e=>{
  const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;
  const x=TABS[(TABS.indexOf(tab)+d+TABS.length)%TABS.length];setTab(x);$('#tab-'+x).focus();
});
let s0=null;try{s0=localStorage.getItem('wbp-tab')}catch(e){}
const h0=location.hash.slice(1);setTab(TABS.includes(h0)?h0:s0);
applyLang();
if(recovered)setTimeout(()=>alert(t('recovered')),400);
