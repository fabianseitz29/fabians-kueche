{
try{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="180" height="180"><rect width="160" height="160" fill="#1f6b4a"/><g transform="translate(0,22)">${PICS.auflauf.s}</g></svg>`;const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=180;c.getContext('2d').drawImage(im,0,0);const u=c.toDataURL('image/png');['apple-touch-icon','icon'].forEach(rel=>{const l=document.createElement('link');l.rel=rel;l.href=u;document.head.appendChild(l)})};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}catch(e){}
const BACKEND=(window.KUECHE_BACKEND||'').trim();
const TAGS={schnell:'Schnell (≤ 30 Min.)',gesund:'Gesund & leicht',festtag:'Festtag',gaeste:'Für Gäste',ofen:'Ofen & Auflauf',pfanne:'Pfanne',eintopf:'Eintopf & Schmorgericht',pasta:'Pasta',veggie:'Vegetarisch',fisch:'Fisch',gefluegel:'Geflügel',fleisch:'Rind & Schwein',hack:'Hackfleisch',mealprep:'Gut vorzukochen',international:'International',bayerisch:'Hausmannskost',fruehling:'Frühling',winter:'Herbst & Winter',rest:'Resteverwertung',dessert:'Desserts',kuchen:'Kuchen & Torten',plaetzchen:'Plätzchen & Kekse',weihnachten:'Weihnachten'};
const BER=[['G','Obst & Gemüse'],['F','Fleisch & Fisch'],['K','Kühlregal & Käse'],['B','Brot & Backwaren'],['T','Trockenwaren & Konserven'],['TK','Tiefkühl'],['D','Getränke & Wein'],['BA','Backzutaten & Süßes'],['W','Gewürze & Öl'],['S','Sonstiges']];
const BNAME=Object.fromEntries(BER);
const WHOLE=['Stk','Zehe','Bund','Dose','Pck','Glas','Stange','Scheiben'];
const QL={fav:'Favorit',idee:'Deine Idee',vorschlag:'Vorschlag',eigen:'Eigenes'};
const AUF=['','leicht','mittel','aufwendig'];
const LS='fabians-kueche-v1';
const DEF={photos:{},sel:{},ratings:{},pantry:{},struck:{},extras:[],last:{},custom:[],hidden:{},phone:'',defP:2};
let S=JSON.parse(JSON.stringify(DEF));
const VER='gh-3';const LOG=[];function log(t){const d=new Date();LOG.push(d.toLocaleTimeString('de-DE')+'.'+String(d.getMilliseconds()).padStart(3,'0')+' '+t);if(LOG.length>10)LOG.shift()}let lastTap={};let lsOk=false,W={loads:0};
try{const l=JSON.parse(localStorage.getItem(LS)||'null');lsOk=true;if(l)S=Object.assign(S,l)}catch(e){}
try{const w=JSON.parse(window.name||'{}');if(w&&w.fk){W=w;if(w.s&&(w.s.t||0)>(S.t||0))S=Object.assign(JSON.parse(JSON.stringify(DEF)),w.s)}}catch(e){}
W.loads=(W.loads||0)+1;function keepName(){try{window.name=JSON.stringify({fk:1,loads:W.loads,s:S})}catch(e){}}keepName();
let view='rezepte';
let F={q:'',tags:[],top:false,sort:'name'};
let saveT=null,syncState=BACKEND?'verbinde …':'nur auf diesem Handy';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\//.test(u||'')?u:'';

function parseIng(s){const [m,e,n,b,v]=s.split('|');return{m:m===''?null:parseFloat(m),e:e||'',n:n,b:b||'S',v:v==='v'}}
function splitIng(i){if(i.m==null&&i.b==='W'&&/,| & | und /.test(i.n))return i.n.split(/,\s*| & | und /).map(x=>x.trim()).filter(Boolean).map(n=>({...i,n:n[0].toUpperCase()+n.slice(1)}));return [i]}
const BUILT=RECIPES.map(r=>({...r,ing:r.i.flatMap(s=>splitIng(parseIng(s)))}));
function all(){return BUILT.filter(r=>!S.hidden[r.id]).concat(S.custom)}
function byId(id){return BUILT.find(r=>r.id===id)||S.custom.find(r=>r.id===id)}
function rating(r){return S.ratings[r.id]!=null?S.ratings[r.id]:r.r}
function tagsOf(r){const t=[...(r.t||[])];if(r.z<=30&&!t.includes('schnell'))t.unshift('schnell');return t}
const defPantry=new Map();BUILT.forEach(r=>r.ing.forEach(i=>{if(i.v)defPantry.set(i.n.toLowerCase(),true)}));defPantry.set('butter',true);
function pl(r,p){return r&&r.pu?p+' '+r.pu:p+' Pers.'}
function plShort(r,p){return r&&r.pu?p+'×':p+'P'}
function isPantryItem(i){const k=i.n.toLowerCase();if(S.pantry[k]!=null)return S.pantry[k];if(!defPantry.get(k))return false;return !((i.e==='g'||i.e==='ml')&&i.m>=200)}
function isPantry(n){const k=n.toLowerCase();return S.pantry[k]!=null?S.pantry[k]:!!defPantry.get(k)}

function frac(x){const w=Math.floor(x+1e-9),f=x-w;let s='';if(f>.2&&f<.3)s='¼';else if(f>.45&&f<.55)s='½';else if(f>.7&&f<.8)s='¾';else if(f>1e-6)return String(Math.round(x*10)/10).replace('.',',');return(w?w:'')+s||'0'}
function fmt(m,e,shop){
 if(m==null)return '';
 if(shop&&WHOLE.includes(e))m=Math.ceil(m-1e-6);
 let u=e;
 if(e==='g'||e==='ml'){
  if(m>=1000){return String(Math.round(m/100)/10).replace('.',',')+(e==='g'?' kg':' l')}
  m=m<10?(shop?Math.ceil(m):Math.round(m*2)/2):m<100?Math.round(m/5)*5:Math.round(m/10)*10;
  return String(m).replace('.',',')+' '+u}
 if(e==='EL'||e==='TL')m=Math.round(m*4)/4;
 const n=frac(m);if(e==='Zehe'&&m>1)u='Zehen';return e==='Stk'?n:n+' '+u}
function amount(i,r,p,shop){return i.m==null?'':fmt(i.m*p/r.p,i.e,shop)}

/* ---------- Gemeinsame Liste (Google Apps Script) ---------- */
const SH=['sel','ratings','struck','extras','last','custom','hidden','pantry'];
const clone=o=>JSON.parse(JSON.stringify(o));
function emptyOf(k){return k==='extras'||k==='custom'?[]:{}}
function sharedOf(o){const r={};SH.forEach(k=>r[k]=clone(o&&o[k]!=null?o[k]:emptyOf(k)));return r}
function diffOps(a,b){const ops=[];for(const sec of SH){const x=a[sec],y=b[sec];
 if(Array.isArray(x)||Array.isArray(y)){if(JSON.stringify(x)!==JSON.stringify(y))ops.push({sec,key:'*',val:y});continue}
 const ks=new Set([...Object.keys(x||{}),...Object.keys(y||{})]);
 for(const k of ks){const vx=(x||{})[k],vy=(y||{})[k];if(JSON.stringify(vx)!==JSON.stringify(vy))ops.push({sec,key:k,val:vy===undefined?null:vy})}}
 return ops}
function applyOps(st,ops){for(const o of ops){if(o.key==='*'){st[o.sec]=clone(o.val);continue}
 if(!st[o.sec]||Array.isArray(st[o.sec]))st[o.sec]={};if(o.val===null)delete st[o.sec][o.key];else st[o.sec][o.key]=clone(o.val)}return st}
let base=null,queue=[],sending=false;
try{base=JSON.parse(localStorage.getItem(LS+'-base')||'null');queue=JSON.parse(localStorage.getItem(LS+'-queue')||'[]')}catch(e){}
if(!base)base=sharedOf(S);
function persistSync(){try{localStorage.setItem(LS+'-base',JSON.stringify(base));localStorage.setItem(LS+'-queue',JSON.stringify(queue))}catch(e){}}
function save(){
 S.t=Date.now();keepName();
 try{localStorage.setItem(LS,JSON.stringify(S));lsOk=true}catch(e){lsOk=false}
 if(!BACKEND)return;
 const ops=diffOps(base,sharedOf(S));if(ops.length){queue.push(...ops);applyOps(base,ops);persistSync()}
 clearTimeout(saveT);saveT=setTimeout(push,300)}
async function push(keep){
 if(!BACKEND||sending||!queue.length)return;sending=true;const ops=queue.slice();let ok=false;
 try{const r=await fetch(BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({ops}),keepalive:!!keep});
  const j=await r.json();if(!j||!j.ok)throw new Error('backend');queue=queue.slice(ops.length);persistSync();gotServer(j.state);syncState='verbunden';ok=true}
 catch(e){syncState='offline – wird nachgeholt'}
 sending=false;if(queue.length)setTimeout(push,ok?50:8000)}
async function pull(){
 if(!BACKEND||sending)return;
 try{const r=await fetch(BACKEND+'?t='+Date.now());const j=await r.json();if(j&&j.ok){if(!queue.length&&!sending)gotServer(j.state);syncState='verbunden'}}
 catch(e){syncState='offline'}
 if(view==='mehr'&&!document.activeElement.matches('input,textarea,select'))vMehr()}
let pendingUI=false;
function gotServer(st){
 base=sharedOf(st||{});persistSync();
 const merged=applyOps(clone(base),queue);const before=JSON.stringify(sharedOf(S));
 SH.forEach(k=>S[k]=merged[k]);
 try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}keepName();
 if(JSON.stringify(sharedOf(S))!==before)refreshUI()}
function refreshUI(){
 const ae=document.activeElement;
 if(document.querySelector('.sheet')||(ae&&ae.matches&&ae.matches('input,textarea,select')&&view!=='rezepte')){pendingUI=true;return}
 if(view==='rezepte'&&document.getElementById('cards')){cards();render0()}else render()}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),1800)}

function go(v){view=v;render();window.scrollTo(0,0)}
function render(){
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 const n=Object.keys(S.sel).filter(id=>byId(id)).length;const c=$('#cnt');c.hidden=!n;c.textContent=n;
 ({rezepte:vRez,auswahl:vSel,liste:vList,mehr:vMehr})[view]()}

function kindOf(r){if(KMAP[r.id])return KMAP[r.id];if(r.k)return r.k;const t=r.t||[];return t.includes('fisch')?'fisch':t.includes('pasta')?'pasta':t.includes('eintopf')?'topf':t.includes('ofen')?'auflauf':'pfanne'}
function pic(r){const k=PICS[kindOf(r)]||PICS.pfanne;return `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="120" fill="${k.bg}"/>${k.s}</svg>`}
/* ---------- Rezepte ---------- */
function vRez(){
 const tagList=Object.keys(TAGS).filter(t=>all().some(r=>tagsOf(r).includes(t)));
 $('#main').innerHTML=`<h1>Was kochen wir?</h1><p class="sub">${all().length} Rezepte · tippe auf + für deine Auswahl</p>
 <div class="tools"><input id="q" type="search" placeholder="Suchen …" value="${esc(F.q)}" aria-label="Suchen">
 <select id="sort" aria-label="Sortieren"><option value="name">A–Z</option><option value="rating">Beste ★</option><option value="zeit">Schnellste</option><option value="last">Lange nicht gekocht</option></select></div>
 <div class="chips" id="chips"><button class="chip ${F.top?'on':''}" data-top="1">Top ★ 4+</button>${tagList.map(t=>`<button class="chip ${F.tags.includes(t)?'on':''}" data-tag="${t}">${esc(TAGS[t])}</button>`).join('')}</div>
 <div class="row" style="margin-bottom:12px"><button class="btn" id="rnd">Überrasch mich</button><span class="hint" id="hits"></span></div>
 <div class="cards" id="cards"></div>`;
 $('#sort').value=F.sort;
 $('#q').oninput=e=>{F.q=e.target.value;cards()};
 $('#sort').onchange=e=>{F.sort=e.target.value;cards()};
 $('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.top){F.top=!F.top}else{const t=b.dataset.tag;F.tags=F.tags.includes(t)?F.tags.filter(x=>x!==t):[...F.tags,t]}
  b.classList.toggle('on');cards()};
 $('#rnd').onclick=()=>{const l=filtered();if(!l.length)return toast('Kein Rezept passt zum Filter');detail(l[Math.floor(Math.random()*l.length)].id)};
 cards()}
function filtered(){
 const q=F.q.trim().toLowerCase();
 let l=all().filter(r=>F.tags.every(t=>tagsOf(r).includes(t))&&(!F.top||(rating(r)||0)>=4)&&(!q||r.n.toLowerCase().includes(q)||r.ing.some(i=>i.n.toLowerCase().includes(q))));
 const s=F.sort;
 l.sort((a,b)=>s==='rating'?(rating(b)||0)-(rating(a)||0):s==='zeit'?a.z-b.z:s==='last'?(S.last[a.id]||0)-(S.last[b.id]||0):a.n.localeCompare(b.n,'de'));
 return l}
function ago(ts){if(!ts)return '';const d=Math.floor((Date.now()-ts)/864e5);return d<1?'heute gekocht':d===1?'gestern gekocht':`vor ${d} Tagen gekocht`}
function cards(){
 const l=filtered();$('#hits').textContent=l.length===all().length?'':l.length+' Treffer';
 $('#cards').innerHTML=l.length?l.map(r=>{const rt=rating(r),sel=S.sel[r.id];
  return `<div class="rc ${sel?'sel':''}"><button class="th" data-open="${esc(r.id)}" aria-label="${esc(r.n)} öffnen">${pic(r)}</button><button class="t" data-open="${esc(r.id)}">${esc(r.n)}
  <div class="meta"><span>${r.z} Min.</span><span>${AUF[r.a]||''}</span>${rt?`<span class="star">★ ${String(rt).replace('.',',')}</span>`:''}<span class="badge ${r.q==='fav'?'fav':''}">${QL[r.q]||''}</span>${S.last[r.id]?`<span>${ago(S.last[r.id])}</span>`:''}</div></button>
  <button class="add" data-add="${esc(r.id)}" aria-label="${sel?'Aus Auswahl entfernen':'Zur Auswahl'}">${sel?esc(plShort(r,sel)):'+'}</button></div>`}).join(''):'<div class="empty">Nichts gefunden. Filter lockern?</div>';
 $('#cards').onclick=e=>{const a=e.target.closest('[data-add]'),o=e.target.closest('[data-open]');
  if(a){toggleSel(a.dataset.add);cards();render0()}else if(o)detail(o.dataset.open)}}
function render0(){const n=Object.keys(S.sel).filter(id=>byId(id)).length;const c=$('#cnt');c.hidden=!n;c.textContent=n}
function toggleSel(id){const now=Date.now();if(lastTap[id]&&now-lastTap[id]<700){log('doppelt ignoriert '+id);return}lastTap[id]=now;if(S.sel[id]){delete S.sel[id];log('entfernt '+id);toast('Entfernt')}else{const rr=byId(id);S.sel[id]=rr&&rr.pu?rr.p:(S.defP||2);log('dazu '+id+' → '+Object.keys(S.sel).length);toast('Zur Auswahl hinzugefügt')}save()}

/* ---------- Detail ---------- */
function detail(id){
 const r=byId(id);if(!r)return;let p=S.sel[id]||(r.pu?r.p:S.defP);
 const sh=document.createElement('div');sh.className='sheet';sh.innerHTML='<div role="dialog" aria-modal="true"></div>';document.body.appendChild(sh);
 const box=sh.firstChild;
 const close=()=>{sh.remove();pendingUI=false;render()};
 sh.onclick=e=>{if(e.target===sh)close()};
 function draw(){
  const rt=rating(r),u=safeUrl(r.url),sel=!!S.sel[id];
  box.innerHTML=`<button class="close" aria-label="Schließen">×</button><h1 style="font-size:30px;padding-right:50px">${esc(r.n)}</h1><div class="hero">${pic(r)}</div>
  <div class="meta" style="margin:8px 0 14px"><span>${r.z} Min.</span><span>${AUF[r.a]||''}</span><span class="badge ${r.q==='fav'?'fav':''}">${QL[r.q]||''}</span>${S.last[id]?`<span>${ago(S.last[id])}</span>`:''}</div>
  <div class="chips" style="padding-bottom:6px">${tagsOf(r).map(t=>`<span class="chip" style="min-height:30px;display:inline-flex;align-items:center;font-size:13px">${esc(TAGS[t]||t)}</span>`).join('')}</div>
  <div class="row" style="justify-content:space-between;margin:10px 0">
   <div class="step"><button data-p="-1" aria-label="Weniger">−</button><span>${esc(pl(r,p))}</span><button data-p="1" aria-label="Mehr">+</button></div>
   <button class="btn ${sel?'':'pri'}" id="tg">${sel?'In der Auswahl ✓':'Zur Auswahl'}</button></div>
  <h2>Zutaten</h2><ul class="ing">${r.ing.map(i=>`<li><span>${esc(i.n)}${isPantry(i.n)?' <span class="hint">· Vorrat</span>':''}</span><span class="am">${esc(amount(i,r,p,false))}</span></li>`).join('')}</ul>
  <h2>Zubereitung</h2><ol class="steps">${(r.s||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
  ${r.note?`<div class="note">${esc(r.note)}</div>`:''}
  <label for="rt">Deine Bewertung</label><select id="rt"><option value="">noch nicht bewertet</option>${[5,4.5,4,3.5,3,2.5,2,1.5,1].map(v=>`<option value="${v}" ${rt==v?'selected':''}>${'★'.repeat(Math.floor(v))}${v%1?'½':''} (${String(v).replace('.',',')})</option>`).join('')}</select>
  <div class="row" style="margin-top:16px">${u?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">Originalrezept öffnen</a>`:''}
  ${r.q==='eigen'?`<button class="btn" id="ed">Bearbeiten</button><button class="btn danger" id="del">Löschen</button>`:`<button class="btn danger" id="hide">Ausblenden</button>`}</div>
  <p class="hint" style="margin-top:10px">Mengen für die Einkaufsliste werden aufgerundet (z. B. ganze Zwiebeln).</p>`;
  box.querySelector('.close').onclick=close;
  box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{p=Math.max(1,Math.min(12,p+ +b.dataset.p));if(S.sel[id]){S.sel[id]=p;save()}draw()});
  box.querySelector('#tg').onclick=()=>{if(S.sel[id]){delete S.sel[id];log('Detail entfernt '+id)}else{S.sel[id]=p;log('Detail dazu '+id)}save();render0();draw()};
  box.querySelector('#rt').onchange=e=>{const v=e.target.value;if(v==='')delete S.ratings[id];else S.ratings[id]=parseFloat(v);save();toast('Bewertung gespeichert')};
  const h=box.querySelector('#hide');if(h)h.onclick=()=>{S.hidden[id]=true;delete S.sel[id];save();toast('Ausgeblendet – unter „Mehr“ wiederherstellbar');close()};
  const ed=box.querySelector('#ed');if(ed)ed.onclick=()=>{sh.remove();go('mehr');form(r)};
  const dl=box.querySelector('#del');if(dl)dl.onclick=()=>{if(dl.dataset.sure){S.custom=S.custom.filter(x=>x.id!==id);delete S.sel[id];save();toast('Gelöscht');close()}else{dl.dataset.sure=1;dl.textContent='Wirklich löschen?'}};
 }
 draw()}

function diag(){return `<p class="hint" style="margin-top:24px;text-align:left">Diagnose · Version ${VER} · Seitenstarts: ${W.loads} · Gerätespeicher: ${lsOk?'ok':'blockiert'} · Konto-Speicher: ${esc(syncState)} · ausgewählt: ${Object.keys(S.sel).length}</p><p class="hint" style="text-align:left;font-size:12px">${LOG.map(esc).join('<br>')}</p>`}
/* ---------- Auswahl ---------- */
function vSel(){
 const ids=Object.keys(S.sel).filter(id=>byId(id));
 $('#main').innerHTML=`<h1>Deine Auswahl</h1><p class="sub">${ids.length?ids.length+' Gerichte · Portionen pro Gericht anpassen':'Noch nichts ausgewählt'}</p>
 ${ids.length?`<div>${ids.map(id=>{const r=byId(id);return `<div class="sel-row"><button class="t" data-open="${esc(id)}" style="text-align:left;font-weight:600">${esc(r.n)}<div class="meta">${r.z} Min.</div></button>
 <div class="step"><button data-id="${esc(id)}" data-p="-1" aria-label="Weniger">−</button><span>${esc(r.pu?S.sel[id]+'×':S.sel[id]+' P.')}</span><button data-id="${esc(id)}" data-p="1" aria-label="Mehr">+</button></div>
 <button class="x" data-rm="${esc(id)}" aria-label="Entfernen">×</button></div>`}).join('')}</div>
 <div style="display:grid;gap:10px;margin-top:20px"><button class="btn pri full" id="toList">Einkaufsliste ansehen</button><button class="btn full" id="clr">Auswahl leeren</button></div>`
 :`<div class="empty">Tippe bei den Rezepten auf <b>+</b>, um Gerichte für die Woche auszuwählen.<br><br><button class="btn pri" id="toRez">Zu den Rezepten</button></div>`}`;
 const m=$('#main');
 m.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.p){const id=b.dataset.id;S.sel[id]=Math.max(1,Math.min(12,S.sel[id]+ +b.dataset.p));save();vSel()}
  else if(b.dataset.rm){delete S.sel[b.dataset.rm];save();render()}
  else if(b.dataset.open)detail(b.dataset.open);
  else if(b.id==='toList')go('liste');else if(b.id==='toRez')go('rezepte');
  else if(b.id==='clr'){if(b.dataset.sure){S.sel={};S.struck={};save();render()}else{b.dataset.sure=1;b.textContent='Wirklich alles leeren?'}}}}

/* ---------- Einkaufsliste ---------- */
function build(){
 const map=new Map();
 for(const [id,p] of Object.entries(S.sel)){const r=byId(id);if(!r)continue;
  for(const i of r.ing){const k=i.n.toLowerCase()+'|'+i.e;let it=map.get(k);
   if(!it){it={k,n:i.n,e:i.e,b:i.b,m:null,from:new Set()};map.set(k,it)}
   if(i.m!=null)it.m=(it.m||0)+i.m*p/r.p;it.from.add(r.n)}}
 const items=[...map.values()];
 return{buy:items.filter(i=>!isPantryItem(i)),pantry:items.filter(i=>isPantryItem(i))}}
function msgText(){
 const {buy,pantry}=build();const d=new Date().toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit'});
 let t=`🛒 *Einkaufsliste* – ${d}\n`;
 const ids=Object.keys(S.sel).filter(id=>byId(id));
 if(ids.length)t+='\n🍽️ '+ids.map(id=>`${byId(id).n} (${pl(byId(id),S.sel[id])})`).join('\n🍽️ ')+'\n';
 for(const [b,name] of BER){const l=buy.filter(i=>i.b===b&&!S.struck[i.k]);if(!l.length)continue;
  t+=`\n*${name}*\n`+l.map(i=>'• '+(i.m!=null?fmt(i.m,i.e,true)+' ':'')+i.n).join('\n')+'\n'}
 const ex=S.extras.filter(x=>!S.struck['x|'+x]);if(ex.length)t+='\n*Extra*\n'+ex.map(x=>'• '+x).join('\n')+'\n';
 const chk=[...new Set(pantry.map(i=>i.n))].filter(n=>!/^(salz|wasser)$/i.test(n));if(chk.length)t+='\n🧂 *Vorrat checken:* '+chk.join(', ')+'\n';
 return t.trim()}
function waHref(){const ph=(S.phone||'').replace(/\D/g,'').replace(/^00/,'');return `https://wa.me/${ph}?text=${encodeURIComponent(msgText())}`}
function vList(){
 const {buy,pantry}=build();const has=buy.length||S.extras.length;
 const row=(i,isEx)=>{const k=isEx?'x|'+i:i.k,off=!!S.struck[k];
  return `<div class="it ${off?'off':''}"><button class="box" data-k="${esc(k)}" aria-label="Abhaken">${off?'✓':''}</button>
  <button class="nm" data-k="${esc(k)}">${isEx?esc(i):`${i.m!=null?`<b>${esc(fmt(i.m,i.e,true))}</b> `:''}${esc(i.n)}<span class="fr">${esc([...i.from].join(', '))}</span>`}</button>
  ${isEx?`<button class="mini" data-rmx="${esc(i)}">Entfernen</button>`:`<button class="mini" data-pan="${esc(i.n)}">Hab ich</button>`}</div>`};
 $('#main').innerHTML=`<h1>Einkaufszettel</h1><p class="sub">${has?'Abgehakt = hab ich schon, wird nicht verschickt':'Wähle zuerst Rezepte aus'}</p>
 ${has?`<div class="paper">${BER.map(([b,name])=>{const l=buy.filter(i=>i.b===b);return l.length?`<div class="grp">${name}</div>`+l.map(i=>row(i)).join(''):''}).join('')}
 ${S.extras.length?`<div class="grp">Extra</div>`+S.extras.map(x=>row(x,true)).join(''):''}</div>`:`<div class="empty"><button class="btn pri" id="toRez">Rezepte auswählen</button></div>`}
 <form id="exf" class="row" style="margin-top:14px;flex-wrap:nowrap"><input id="ex" placeholder="Extra dazu, z. B. Milch, Kaffee" aria-label="Extra-Artikel"><button class="btn" type="submit">Dazu</button></form>
 ${has?`<div class="bar"><a class="btn wa" id="wa" href="${esc(waHref())}" target="_blank" rel="noopener">Per WhatsApp senden</a><button class="btn" id="cp">Kopieren</button></div>`:''}
 ${pantry.length?`<details><summary>Vorrat · ${pantry.length} Dinge, die du meist daheim hast</summary><p class="hint">Diese Zutaten stehen nicht auf dem Zettel. Tippe auf „Auf Zettel“, wenn etwas aus ist. In der WhatsApp-Nachricht stehen sie unten als „Vorrat checken“.</p>
 ${pantry.map(i=>`<div class="it"><span></span><span class="nm">${i.m!=null?esc(fmt(i.m,i.e,true))+' ':''}${esc(i.n)}</span><button class="mini" data-unpan="${esc(i.n)}">Auf Zettel</button></div>`).join('')}</details>`:''}
 ${has?`<button class="btn full" id="rs" style="margin-top:16px">Häkchen & Extras zurücksetzen</button>`:''}
 ${S.phone?'':'<p class="hint" style="margin-top:12px">Tipp: Unter „Mehr“ deine WhatsApp-Nummer eintragen, dann geht die Liste direkt an dich statt erst den Kontakt wählen zu müssen.</p>'}`;
 const m=$('#main');
 $('#exf').onsubmit=e=>{e.preventDefault();const v=$('#ex').value.trim();if(v&&!S.extras.includes(v)){S.extras.push(v);save()}vList()};
 m.onclick=async e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.k){const k=b.dataset.k;if(S.struck[k])delete S.struck[k];else S.struck[k]=true;save();vList()}
  else if(b.dataset.pan){S.pantry[b.dataset.pan.toLowerCase()]=true;save();toast('Als Vorrat gemerkt');vList()}
  else if(b.dataset.unpan){S.pantry[b.dataset.unpan.toLowerCase()]=false;save();vList()}
  else if(b.dataset.rmx){S.extras=S.extras.filter(x=>x!==b.dataset.rmx);delete S.struck['x|'+b.dataset.rmx];save();vList()}
  else if(b.id==='toRez')go('rezepte');
  else if(b.id==='rs'){S.struck={};S.extras=[];save();vList()}
  else if(b.id==='wa'){const now=Date.now();Object.keys(S.sel).forEach(id=>S.last[id]=now);save()}
  else if(b.id==='cp'){try{await navigator.clipboard.writeText(msgText());toast('Liste kopiert')}catch(err){toast('Kopieren nicht möglich')}}}}

/* ---------- Mehr ---------- */
function vMehr(){
 const hid=BUILT.filter(r=>S.hidden[r.id]);
 $('#main').innerHTML=`<h1>Mehr</h1><p class="sub">Einstellungen und eigene Rezepte</p>
 <h2>Einstellungen</h2>
 <label for="ph">Deine WhatsApp-Nummer (mit Ländervorwahl)</label><input id="ph" inputmode="tel" placeholder="z. B. 49151 12345678" value="${esc(S.phone)}">
 <p class="hint">Leer lassen, dann wählst du beim Senden den Chat (z. B. dich selbst oder Dominik).</p>
 <label>Standard-Portionen</label><div class="step"><button data-dp="-1" aria-label="Weniger">−</button><span>${S.defP} Pers.</span><button data-dp="1" aria-label="Mehr">+</button></div>
 <h2>Eigenes Rezept</h2><button class="btn pri" id="new">Neues Rezept anlegen</button>
 ${S.custom.length?`<div style="margin-top:12px">${S.custom.map(r=>`<div class="sel-row" style="grid-template-columns:minmax(0,1fr) auto"><span style="font-weight:600">${esc(r.n)}</span><button class="mini" data-edit="${esc(r.id)}">Bearbeiten</button></div>`).join('')}</div>`:''}
 <div id="formbox"></div>
 ${hid.length?`<h2>Ausgeblendet</h2>${hid.map(r=>`<div class="sel-row" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(r.n)}</span><button class="mini" data-show="${esc(r.id)}">Zurückholen</button></div>`).join('')}`:''}
 <h2>Gemeinsame Liste</h2><p class="hint">Status: ${esc(syncState)}. Auswahl, Einkaufszettel, Bewertungen und eigene Rezepte teilt ihr euch – was einer antippt, sieht der andere nach wenigen Sekunden. WhatsApp-Nummer und Standard-Portionen gelten nur für dieses Handy.</p><button class="btn" id="sync" style="margin-top:8px">Jetzt abgleichen</button>${diag()}`;
 const m=$('#main');
 $('#ph').onchange=e=>{S.phone=e.target.value.trim();save();toast('Gespeichert')};
 m.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.dp){S.defP=Math.max(1,Math.min(12,S.defP+ +b.dataset.dp));save();vMehr()}
  else if(b.id==='new')form(null);
  else if(b.dataset.edit)form(byId(b.dataset.edit));
  else if(b.dataset.show){delete S.hidden[b.dataset.show];save();vMehr()}
  else if(b.id==='sync'){toast('Gleiche ab …');push();pull()}}}
const UNITS={g:'g',kg:'g',ml:'ml',l:'ml',el:'EL',tl:'TL',stk:'Stk','stück':'Stk',zehe:'Zehe',zehen:'Zehe',bund:'Bund',dose:'Dose',dosen:'Dose',pck:'Pck',packung:'Pck',prise:'Prise',msp:'Msp',scheiben:'Scheiben',scheibe:'Scheiben',glas:'Glas',stange:'Stange',stangen:'Stange'};
const GUESS=[['W',/salz|pfeffer|öl\b|öl |gewürz|pulver|curry|zucker|mehl|brühe|stärke|oregano|thymian|majoran|muskat|kümmel|zimt|chili/i],['F',/hack|hähnchen|huhn|pute|rind|schwein|speck|schinken|lachs|fisch|wurst|würst|filet|garnele|bacon|thunfisch/i],['TK',/tk|tiefkühl|fischstäbchen/i],['K',/milch|sahne|käse|feta|quark|joghurt|butter|\beier?\b|schmand|crème|creme|mozzarella|parmesan|spätzle|gnocchi/i],['B',/brot|brötchen|semmel|toast|wrap|baguette/i],['G',/zwiebel|knoblauch|paprika|zucchini|kartoffel|möhre|karotte|lauch|kohl|brokkoli|salat|gurke|zitrone|limette|apfel|pilz|champignon|petersilie|schnittlauch|dill|basilikum|ingwer|spinat|kürbis|sellerie|spargel|kohlrabi|rosmarin/i]];
function parseLine(l){
 l=l.trim();if(!l)return null;const mm=l.match(/^([\d.,/½¼¾]+)\s*([A-Za-zäöüÄÖÜ]+\.?)?\s+(.+)$/);
 let m=null,e='',n=l;
 if(mm){m=parseFloat(mm[1].replace(',','.').replace('½','.5').replace('¼','.25').replace('¾','.75'));if(mm[1]==='½')m=.5;
  const u=(mm[2]||'').replace('.','').toLowerCase();
  if(UNITS[u]){e=UNITS[u];n=mm[3];if(u==='kg'||u==='l')m*=1000}else{e='Stk';n=(mm[2]?mm[2]+' ':'')+mm[3]}}
 const g=GUESS.find(([,re])=>re.test(n));const b=g?g[0]:'T';
 return{m:isNaN(m)?null:m,e,n:n.trim(),b,v:b==='W'}}
function ingToLine(i){return (i.m!=null?String(Math.round(i.m*100)/100).replace('.',',')+' ':'')+(i.e&&i.e!=='Stk'?i.e+' ':'')+i.n}
function form(r){
 const fb=$('#formbox');if(!fb)return;const t=new Set(r?r.t:[]);
 fb.innerHTML=`<form id="rf" style="margin-top:14px" class="paper"><h2 style="margin-top:12px">${r?'Rezept bearbeiten':'Neues Rezept'}</h2>
 <label for="fn">Name</label><input id="fn" required value="${esc(r?r.n:'')}">
 <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"><div><label for="fz">Minuten</label><input id="fz" type="number" inputmode="numeric" value="${r?r.z:30}"></div>
 <div><label for="fp">Portionen</label><input id="fp" type="number" inputmode="numeric" value="${r?r.p:2}"></div>
 <div><label for="fa">Aufwand</label><select id="fa"><option value="1">leicht</option><option value="2">mittel</option><option value="3">aufwendig</option></select></div></div>
 <label>Kategorien</label><div class="row" id="ft">${Object.keys(TAGS).filter(k=>k!=='schnell').map(k=>`<button type="button" class="chip ${t.has(k)?'on':''}" data-t="${k}">${esc(TAGS[k])}</button>`).join('')}</div>
 <label for="fu">Link (optional)</label><input id="fu" type="url" placeholder="https://…" value="${esc(r?r.url:'')}">
 <label for="fi">Zutaten – eine pro Zeile</label><textarea id="fi" placeholder="200 g Sahne&#10;2 Zwiebeln&#10;1 EL Senf&#10;Salz">${esc(r?r.ing.map(ingToLine).join('\n'):'')}</textarea>
 <label for="fs">Zubereitung – ein Schritt pro Zeile</label><textarea id="fs">${esc(r?(r.s||[]).join('\n'):'')}</textarea>
 <label for="fo">Notiz (optional)</label><input id="fo" value="${esc(r?r.note||'':'')}">
 <div class="row" style="margin:16px 0 8px"><button class="btn pri" type="submit">Speichern</button><button class="btn" type="button" id="fc">Abbrechen</button></div></form>`;
 $('#fa').value=r?r.a:1;
 $('#ft').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t;t.has(k)?t.delete(k):t.add(k);b.classList.toggle('on')};
 $('#fc').onclick=()=>{fb.innerHTML=''};
 $('#rf').onsubmit=e=>{e.preventDefault();
  const rec={id:r?r.id:'c'+Date.now().toString(36),q:'eigen',n:$('#fn').value.trim()||'Ohne Namen',z:Math.max(1,parseInt($('#fz').value)||30),p:Math.max(1,parseInt($('#fp').value)||2),a:+$('#fa').value,r:null,
   url:safeUrl($('#fu').value.trim()),t:[...t],ing:$('#fi').value.split('\n').map(parseLine).filter(Boolean),s:$('#fs').value.split('\n').map(x=>x.trim()).filter(Boolean),note:$('#fo').value.trim()};
  if(r)S.custom=S.custom.map(x=>x.id===r.id?rec:x);else S.custom.push(rec);save();toast('Rezept gespeichert');vMehr()};
 fb.scrollIntoView({behavior:'smooth',block:'start'})}

$('#nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)};
const bye=()=>{if(queue.length){clearTimeout(saveT);push(true)}};window.addEventListener('pagehide',bye);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')bye();else pull()});
document.addEventListener('focusout',()=>{if(pendingUI){setTimeout(()=>{if(pendingUI&&!document.querySelector('.sheet')){pendingUI=false;refreshUI()}},50)}});
setInterval(()=>{if(document.visibilityState==='visible'&&!queue.length)pull()},15000);
render();

if(BACKEND){syncState='verbinde …';if(queue.length)push();else pull()}
}
