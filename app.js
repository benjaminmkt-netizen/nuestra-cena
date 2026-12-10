/* Nuestra cena · app */
(()=>{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>(crypto.randomUUID?crypto.randomUUID().replace(/-/g,'').slice(0,16):Date.now().toString(36)+Math.random().toString(36).slice(2,9));
const CFG=window.NC_CONFIG||{};const EJ=window.NC_EJES;const IDEAS=(window.NC_IDEAS||[]).map((r,i)=>({i,n:r[0],t:r[1],f:r[2],a:r[3],s:r[4],m:r[5].split(' ').filter(Boolean),g:r[6],por:r[7],ing:r[8].split(';').map(x=>{const[n,c,u,p]=x.split('|');return{n,c:+c,u,p}}),d:r[9]}));
const PAS={F:'Frutas y verduras',C:'Carnes y pescados',L:'Lácteos y huevo',P:'Panadería',A:'Abarrotes y especias',V:'Vinos y bebidas',O:'Otros'};
const TIEMPOS=[['entrada','Entrada'],['fuerte','Plato fuerte'],['postre','Postre'],['bebida','Bebida']];
const TLOW={entrada:'entrada',fuerte:'plato fuerte',postre:'postre',bebida:'bebida'};
const FASES=[['antes','Antes de la cena'],['dia','El día'],['servir','Al servir']];
const PASILLOS=Object.values(PAS);
const UNIDADES=['pz','g','kg','ml','l','taza','cda','cdta','manojo','al gusto'];
const CATS=['Decoración','Vino y bebidas','Servicios','Otros'];
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const lab=(arr,k)=>(arr.find(x=>x[0]===k)||[,''])[1];
const GOLD='#C9A45C';
const sv=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I={x:sv('<path d="M7 7l10 10M17 7 7 17"/>'),plus:sv('<path d="M12 5v14M5 12h14"/>'),minus:sv('<path d="M6 12h12"/>'),back:sv('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="heart" d="M12 19.5s-7-4.3-8.9-8.4C1.7 8 3.4 4.8 6.6 4.8c2 0 3.3 1.1 4.2 2.4h2.4c.9-1.3 2.2-2.4 4.2-2.4 3.2 0 4.9 3.2 3.5 6.3-1.9 4.1-8.9 8.4-8.9 8.4z" style="stroke-linejoin:round"/></svg>',
 check:sv('<path d="M6.5 12.5l3.5 3.5 7.5-8"/>'),copy:sv('<rect x="8.5" y="8.5" width="11" height="11" rx="3"/><path d="M15.5 5.5a2 2 0 0 0-2-2h-7a3 3 0 0 0-3 3v7a2 2 0 0 0 2 2"/>'),
 edit:sv('<path d="M14.5 5.5l4 4M4.5 19.5l.8-3.7L15.6 5.5a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2L8.2 18.7z"/>'),
 down:sv('<path d="M12 4.5v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>'),share:sv('<path d="M12 15V4.5M8 8l4-4 4 4"/><path d="M6.5 11.5H6a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5a2 2 0 0 0-2-2h-.5"/>'),
 cam:sv('<path d="M4 8.6A2.6 2.6 0 0 1 6.6 6h1.2l1.1-1.6a1.3 1.3 0 0 1 1.1-.6h4a1.3 1.3 0 0 1 1.1.6L16.2 6h1.2A2.6 2.6 0 0 1 20 8.6v7.8a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 16.4z"/><circle cx="12" cy="12.4" r="3.2"/>'),
 dots:sv('<circle cx="5.5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.6" fill="currentColor" stroke="none"/>'),trash:sv('<path d="M4.5 7h15M10 7V5.2c0-.7.5-1.2 1.2-1.2h1.6c.7 0 1.2.5 1.2 1.2V7M6.5 7l.9 11.3A2 2 0 0 0 9.4 20h5.2a2 2 0 0 0 2-1.7L17.5 7"/>'),env:sv('<rect x="3.6" y="5.6" width="16.8" height="12.8" rx="3.4"/><path d="M4.6 7.6l6.2 4.5a2 2 0 0 0 2.4 0l6.2-4.5"/>'),info:sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>'),spark:sv('<path d="M12 3.5l1.8 4.9 4.9 1.8-4.9 1.8L12 16.9l-1.8-4.9-4.9-1.8 4.9-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'),
 phone:sv('<rect x="6.5" y="2.8" width="11" height="18.4" rx="3"/><path d="M10.5 18h3"/>'),key:sv('<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5 19 4M16 7l2 2M14 9l1.5 1.5"/>'),
 wa:sv('<path d="M5 19l1-3.4A7.5 7.5 0 1 1 9 18.5z"/><path d="M9.5 9.2c.3 1.9 2.4 4 4.3 4.4l1-1-1.6-.8-.6.6c-.8-.3-1.6-1.1-1.9-1.9l.6-.6-.8-1.6z" style="stroke-width:1.2"/>')};
const GLASSES='<svg viewBox="0 0 120 70" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-14 46 40)"><path d="M34 10h24l-2 17a10 10 0 0 1-20 0z"/><path d="M36 20h20" opacity=".5"/><path d="M46 37v20M38 58h16"/></g><g transform="rotate(14 74 40)"><path d="M62 10h24l-2 17a10 10 0 0 1-20 0z"/><path d="M64 20h20" opacity=".5"/><path d="M74 37v20M66 58h16"/></g><path d="M60 4v-2M53 6l-2-2M67 6l2-2"/></g></svg>';
const ICON={platillos:'<path d="M4.6 16.6a7.4 7.4 0 0 1 14.8 0z"/><path d="M3.5 19.6h17"/><path d="M12 9.2V7.6"/><circle cx="12" cy="6.3" r="1.3"/>',tareas:'<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="5.6"/><path d="M8.4 12.3l2.5 2.5 4.8-5"/>',super:'<path d="M6.4 8h11.2a1.2 1.2 0 0 1 1.2 1.3l-.7 8.6a2.4 2.4 0 0 1-2.4 2.1H8.3a2.4 2.4 0 0 1-2.4-2.1l-.7-8.6A1.2 1.2 0 0 1 6.4 8z"/><path d="M9 10.5V7.4a3 3 0 0 1 6 0v3.1"/>',gastos:'<rect x="3.6" y="6.4" width="16.8" height="13" rx="3.6"/><path d="M16.6 6.4V5.6a1.6 1.6 0 0 0-1.9-1.6L6.3 5.4a3 3 0 0 0-2.7 2.9"/><path d="M20.4 11h-3a2 2 0 0 0 0 4h3"/><circle cx="17.5" cy="13" r=".7" fill="currentColor" stroke="none"/>',detalles:'<rect x="3.6" y="5.6" width="16.8" height="12.8" rx="3.4"/><path d="M4.6 7.6l6.2 4.5a2 2 0 0 0 2.4 0l6.2-4.5"/>'};
ICON.ideas='<path d="M12 3.5l1.8 4.9 4.9 1.8-4.9 1.8L12 16.9l-1.8-4.9-4.9-1.8 4.9-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>';
const TABS=[['platillos','Menú'],['ideas','Ideas'],['tareas','Tareas'],['super','Súper'],['gastos','Gastos']];
const ADD={platillos:['plato','Agregar platillo'],tareas:['tarea','Agregar tarea'],super:['extra','Agregar al súper'],gastos:['gasto','Agregar gasto']};

const S={cenas:{},items:{},cfg:{},cur:null,tab:'platillos',plato:null,ideasT:'',view:null,modal:null,mode:'cargando',confirm:false,inv:{fmt:'post',menu:true},refocus:null,up:{},gate:null,veg:false,seedN:0};
let sb=null,CASA=null,pending=false,invBlob=null,chan=null,deferredPrompt=null;
const LS={get(k,d){try{const v=localStorage.getItem('nc.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('nc.'+k,JSON.stringify(v))}catch(e){}}};
S.cur=LS.get('cur',null);const t0=LS.get('tab','platillos');if(TABS.some(x=>x[0]===t0))S.tab=t0;
const remember=()=>{LS.set('cur',S.cur);LS.set('tab',S.tab)};

/* ---------- datos (Supabase + caché + cola sin conexión) ---------- */
const box={cenas:'cenas',items:'items',config:'cfg'};
let outbox=LS.get('outbox',[]);let cacheT=null;
function saveCache(){clearTimeout(cacheT);cacheT=setTimeout(()=>{if(CASA)LS.set('cache:'+CASA,{cenas:S.cenas,items:S.items,cfg:S.cfg})},300)}
function queue(op){outbox=outbox.filter(o=>!(o.col===op.col&&o.id===op.id));outbox.push(op);LS.set('outbox',outbox)}
async function send(op){if(op.t==='del'){const{error}=await sb.from('docs').delete().match({casa:CASA,col:op.col,id:op.id});if(error)throw error}else{const{error}=await sb.from('docs').upsert({casa:CASA,col:op.col,id:op.id,data:op.data,updated_at:new Date().toISOString()});if(error)throw error}}
async function flush(){if(!sb||!CASA||!outbox.length||!navigator.onLine)return;const ops=outbox.slice();for(const op of ops){try{await send(op);outbox=outbox.filter(o=>o!==op&&!(o.col===op.col&&o.id===op.id&&o.ts===op.ts));LS.set('outbox',outbox)}catch(e){console.log(e);break}}soft()}
function write(op){op.ts=Date.now();queue(op);saveCache();flush()}
function put(c,id,data){S[box[c]][id]=data;render();write({t:'up',col:c,id,data})}
function upd(c,id,f){const cur=S[box[c]][id];if(!cur)return;put(c,id,{...cur,...f})}
function del(c,id){delete S[box[c]][id];render();write({t:'del',col:c,id})}
function apply(row){if(!row||row.casa!==CASA)return;const b=box[row.col];if(!b)return;if(outbox.some(o=>o.col===row.col&&o.id===row.id))return;S[b][row.id]=row.data}
async function loadAll(){const{data,error}=await sb.from('docs').select('col,id,data').eq('casa',CASA);if(error)throw error;
  const o={cenas:{},items:{},cfg:{}};data.forEach(r=>{const b=box[r.col];if(b)o[b][r.id]=r.data});
  for(const op of outbox){const b=box[op.col];if(op.t==='del')delete o[b][op.id];else o[b][op.id]=op.data}
  S.cenas=o.cenas;S.items=o.items;S.cfg=o.cfg;S.mode='ok';saveCache();soft()}
function subscribe(){if(chan)sb.removeChannel(chan);
  chan=sb.channel('casa-'+CASA)
   .on('postgres_changes',{event:'INSERT',schema:'public',table:'docs',filter:'casa=eq.'+CASA},p=>{apply(p.new);saveCache();soft()})
   .on('postgres_changes',{event:'UPDATE',schema:'public',table:'docs',filter:'casa=eq.'+CASA},p=>{apply(p.new);saveCache();soft()})
   .on('postgres_changes',{event:'DELETE',schema:'public',table:'docs'},p=>{const r=p.old||{};if(r.casa===CASA&&box[r.col]){delete S[box[r.col]][r.id];saveCache();soft()}})
   .subscribe()}
function soft(){const a=document.activeElement;if(a&&a.matches('input,select,textarea')&&a.closest('#app,#modal'))pending=true;else render()}
document.addEventListener('focusout',()=>{if(pending)setTimeout(()=>{const a=document.activeElement;if(!(a&&a.matches('input,select,textarea')))render()},50)});
addEventListener('online',()=>{render();flush();if(CASA)loadAll().catch(()=>{})});addEventListener('offline',()=>render());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&CASA&&navigator.onLine){flush();loadAll().catch(()=>{})}});

/* ---------- utilidades ---------- */
const N=()=>({a:S.cfg.pareja?.a||'Él',b:S.cfg.pareja?.b||'Ella'});
const cena=()=>S.cenas[S.cur];
const byO=(a,b)=>(a.o||0)-(b.o||0);
const its=(t,cid=S.cur)=>Object.entries(S.items).filter(([,x])=>x.cena===cid&&x.tipo===t).map(([id,x])=>({id,...x})).sort(byO);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim();
const hash=s=>{let h=5381;for(const ch of s)h=(h*33^ch.charCodeAt(0))>>>0;return h.toString(36)};
const kid=k=>'k_'+S.cur+'_'+hash(k);
const mxn=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(n||0);
const fq=n=>Number.isFinite(n)&&n>0?(Math.round(n*100)/100).toLocaleString('es-MX'):'';
const pct=(a,b)=>b?Math.min(100,a/b*100):0;
const qty=(c,u)=>u==='al gusto'?'al gusto':fq(c)+(u?' '+u:'');
const blob=p=>CFG.url+'/storage/v1/object/public/fotos/'+String(p).split('/').map(encodeURIComponent).join('/');
function when(c){if(!c?.fecha)return null;const[y,m,d]=c.fecha.split('-').map(Number);const[h,mi]=(c.hora||'20:00').split(':').map(Number);return new Date(y,m-1,d,h,mi)}
function fFecha(c,cap){const d=when(c);if(!d)return 'Fecha por definir';const s=`${DIA[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}`;return cap?s[0].toUpperCase()+s.slice(1):s}
function fHora(c){if(!c?.hora)return '';let[h,m]=c.hora.split(':').map(Number);const ap=h>=12?'pm':'am';h=h%12||12;return `${h}:${String(m).padStart(2,'0')} ${ap}`}
function cd(c){const d=when(c);if(!d)return 'Sin fecha';const ms=d-new Date();if(ms<=0)return ms>-6*36e5?'¡Es hoy!':'Ya fue';const dd=Math.floor(ms/864e5),hh=Math.floor(ms%864e5/36e5),mm=Math.floor(ms%36e5/6e4);return dd?`Faltan ${dd} ${dd===1?'día':'días'}, ${hh} h`:`Faltan ${hh} h ${mm} min`}
function temporada(fecha){const d=fecha?new Date(fecha+'T12:00'):new Date();const m=d.getMonth()+1;return m>=3&&m<=5?'p':m>=6&&m<=8?'v':m>=9&&m<=11?'o':'i'}
const temp=c=>c.temporada||temporada(c.fecha);
function elegidos(cid=S.cur){const ps=its('plato',cid);return ps.filter(p=>p.elegido||ps.filter(q=>q.tiempo===p.tiempo).length===1)}
function cover(cid){const e=elegidos(cid);return (e.find(p=>p.foto&&p.tiempo==='fuerte')||e.find(p=>p.foto)||its('plato',cid).find(p=>p.foto)||{}).foto}
function compraOf(key){if(key[0]==='x')return S.items[key.slice(1)]||{};return S.items[kid(key)]||{}}
function setCompra(key,f){if(key[0]==='x'){upd('items',key.slice(1),f);return}const d=kid(key);if(S.items[d])upd('items',d,f);else put('items',d,{cena:S.cur,tipo:'compra',ok:false,...f})}
function superList(){
  const c=cena(),ps=elegidos(),map={};
  its('ing').forEach(g=>{const p=ps.find(x=>x.id===g.plato);if(!p)return;const f=(+c.personas||2)/(+p.porciones||2);const key=norm(g.nombre)+'|'+(g.unidad||'');
    const e=map[key]||(map[key]={key,nombre:g.nombre,unidad:g.unidad||'',cant:0,pasillo:g.pasillo||'Otros',de:[],casa:true});
    if(g.unidad!=='al gusto')e.cant+=(+g.cant||0)*f;if(!e.de.includes(p.nombre))e.de.push(p.nombre);if(!g.casa)e.casa=false});
  const list=Object.values(map).map(e=>{const k=compraOf(e.key);return {...e,ok:!!k.ok,precio:+k.precio||0}});
  its('extra').forEach(x=>list.push({key:'x'+x.id,extra:x.id,nombre:x.nombre,unidad:x.unidad||'',cant:+x.cant||0,pasillo:x.pasillo||'Otros',de:['Agregado a mano'],casa:false,ok:!!x.ok,precio:+x.precio||0}));
  return list}
function money(){const c=cena(),buy=superList().filter(e=>!e.casa),got=buy.filter(e=>e.ok),pend=buy.filter(e=>!e.ok),otros=its('gasto');
  const sup=got.reduce((s,e)=>s+e.precio,0),ot=otros.reduce((s,x)=>s+(+x.monto||0),0);
  return {buy,got,pend,otros,sup,ot,tot:sup+ot,est:pend.reduce((s,e)=>s+e.precio,0),sinP:pend.filter(e=>!e.precio).length,gotSinP:got.filter(e=>!e.precio).length,pres:+c.presupuesto||0}}
const opts=(arr,sel)=>arr.map(v=>{const[val,l]=Array.isArray(v)?v:[v,v];return `<option value="${esc(val)}"${val===sel?' selected':''}>${esc(l)}</option>`}).join('');
const radios=(name,arr,sel)=>`<div class="chips">${arr.map(v=>{const[val,l]=Array.isArray(v)?v:[v,v];return `<label class="chip"><input type="radio" name="${name}" value="${esc(val)}"${val===sel?' checked':''}>${esc(l)}</label>`}).join('')}</div>`;
const who=q=>{const n=N();return q==='a'?n.a:q==='b'?n.b:'Ambos'};
const prog=(a,b,l)=>`<div class="prog"><span class="caption">${a} de ${b} ${l}</span><span class="label">${Math.round(pct(a,b))}%</span></div><div class="bar"><i style="width:${pct(a,b)}%"></i></div>`;
const L=(l,inp,full)=>`<label${full?' class="full"':''}><span class="label">${l}</span>${inp}</label>`;
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function quickDates(){const t=new Date();t.setHours(12,0,0,0);const nxt=dow=>{const d=new Date(t);d.setDate(d.getDate()+((dow-d.getDay()+7)%7));return d};
  const vi=nxt(5),sa=nxt(6),ps=new Date(sa);ps.setDate(ps.getDate()+7);return [['Este viernes '+vi.getDate(),ymd(vi)],['Este sábado '+sa.getDate(),ymd(sa)],['Próximo sábado '+ps.getDate(),ymd(ps)]]}
const CAL=sv('<rect x="3.8" y="5" width="16.4" height="15" rx="3.5"/><path d="M3.8 9.8h16.4M8.2 3.2v3.4M15.8 3.2v3.4"/>'),CLOCK=sv('<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 2"/>');
function dateF(v){return `<div class="full"><span class="label">Fecha</span><label class="pick">${CAL}<span class="pv" data-pv="fecha">${v?esc(fFecha({fecha:v},1)):'Elegir fecha'}</span><span class="pchev">Cambiar</span><input type="date" name="fecha" value="${esc(v||'')}" data-ch="pick"></label>
  <div class="chips" style="margin-top:8px">${quickDates().map(([l,d])=>`<button type="button" class="chip" data-act="qpick" data-n="fecha" data-v="${d}" aria-pressed="${v===d}">${l}</button>`).join('')}</div></div>`}
function horaF(v,formato){const hs=formato==='b'?['11:00','12:00','13:00']:['19:00','20:00','21:00'];
  return `<div class="full"><span class="label">Hora</span><label class="pick">${CLOCK}<span class="pv" data-pv="hora">${v?esc(fHora({hora:v})):'Elegir hora'}</span><span class="pchev">Cambiar</span><input type="time" name="hora" value="${esc(v||'')}" data-ch="pick"></label>
  <div class="chips" style="margin-top:8px">${hs.map(h=>`<button type="button" class="chip" data-act="qpick" data-n="hora" data-v="${h}" aria-pressed="${v===h}">${fHora({hora:h})}</button>`).join('')}</div></div>`}
function persF(v){const n=Math.min(60,Math.max(1,v||2)),max=Math.max(30,n);return L('Personas',`<select class="field" name="personas">${opts(Array.from({length:max},(_,i)=>[String(i+1),`${i+1} ${i?'personas':'persona'}`]),String(n))}</select>`,1)}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;

/* ---------- inspiración ---------- */
function rng(seed){let x=seed||1;return()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648}}
function scoreIdeas(c,extraSeed=0){
  const f=c.formato||'c',a=c.ambiente||'c',s=temp(c),m=c.motivo||'',p=+c.personas||2,r=rng(hash(S.cur||'x').length*97+[...(S.cur||'')].reduce((t,ch)=>t+ch.charCodeAt(0),0)+extraSeed);
  return IDEAS.map(x=>{let sc=0;
    sc+=x.f==='*'||x.f.includes(f)?4:-6;
    sc+=x.a==='*'||x.a.includes(a)?2:-1;
    sc+=x.s==='*'||x.s.includes(s)?2:-3;
    if(m&&x.m.includes(m))sc+=4;
    if(p>=8&&(x.g.includes('a')||/[cp]/.test(x.f)))sc+=1;
    if(p<=2&&x.f.includes('e'))sc+=1;
    if(S.veg&&!x.g.includes('v'))sc-=100;
    return {...x,sc:sc+r()*1.5}}).sort((u,v)=>v.sc-u.sc)}
function yaAgregada(x){return its('plato').some(p=>norm(p.nombre)===norm(x.n))}
function addIdea(x,silent){if(yaAgregada(x)){if(!silent)toast('Ya está en sus platillos');return}
  const solo=!its('plato').some(p=>p.tiempo===x.t);const id=uid();let o=Date.now();
  put('items',id,{cena:S.cur,tipo:'plato',tiempo:x.t,nombre:x.n,porciones:x.por,elegido:false,notas:x.d,o:o++});
  x.ing.forEach(g=>put('items',uid(),{cena:S.cur,tipo:'ing',plato:id,nombre:g.n,cant:g.c,unidad:g.u,pasillo:PAS[g.p]||'Otros',casa:false,o:o++}));
  if(!silent)toast(solo?`${x.n} va en el menú`:`${x.n} agregado como opción`)}
const TAGS={v:'Vegetariano',m:'Mar',x:'Picante',a:'Se prepara antes',r:'Rápido'};
function guia(c){const p=+c.personas||2,f=c.formato||'c',s=temp(c),m=c.motivo||'',out=[];
  const vino=Math.max(1,Math.ceil(p/2.5));out.push([vino,vino===1?'botella de vino':'botellas de vino','≈ 2–3 copas por persona']);
  if(['an','ao','cu'].includes(m))out.push([Math.max(1,Math.ceil(p/6)),'de espumoso','para el brindis']);
  if(f==='g'||c.ambiente==='r')out.push([p*3,'cervezas','≈ 3 por persona']);
  out.push([Math.ceil(p*(s==='v'?1.5:1)),'kg de hielo',s==='v'?'extra por el calor':'1 kg por persona']);
  out.push([p,'litros de agua','1 por persona']);
  if(f==='p')out.push([fq(p*0.3),'kg de botana','como plato principal']);else out.push([fq(p*0.1),'kg de botana','para recibir']);
  if(f==='g')out.push([fq(p*0.35),'kg de carne','350 g por persona']);
  if(m==='ao')out.push([p*12,'uvas','12 por persona']);
  return out}
function ambiente(c){const base=NC_AMBIENTE[c.ambiente||'c']||NC_AMBIENTE.c,mo=(NC_AMBIENTE.motivo||{})[c.motivo]||{};return {...base,...mo}}

/* ---------- vistas ---------- */
function statusV(){return !navigator.onLine?'Sin conexión: pueden seguir usando la app y los cambios se guardan al volver la señal.':outbox.length?`Guardando ${outbox.length} cambio${outbox.length>1?'s':''}…`:S.mode==='error'?'No se pudo leer la base de datos. Revisa tu conexión.':''}

function gateV(){const first=S.gate==='nueva';return `<div class="gate"><form class="box" data-form="codigo"><div class="orn" style="width:96px">${GLASSES}</div><h1>Nuestra cena</h1>
  <p>${first?'Elijan el código de su casa. Con él entrarán desde cualquier celular.':'Escriban el código de su casa para entrar.'}</p>
  <input class="field" name="codigo" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${first?'Mínimo 6 caracteres':'Código de la casa'}" required minlength="6">
  <button class="btn gold">${first?'Crear y entrar':'Entrar'}</button><p class="err" id="gerr">${esc(S.gateMsg||'')}</p>
  ${first?'<p class="fine">Usen algo que solo ustedes sepan, por ejemplo una frase con números. Compártanlo solo entre ustedes.</p>':''}</form></div>`}

function homeV(){
  const n=N(),now=Date.now(),all=Object.entries(S.cenas).map(([id,c])=>({id,...c}));
  const up=all.filter(c=>!when(c)||when(c)>now-6*36e5).sort((a,b)=>(a.fecha||'9999').localeCompare(b.fecha||'9999')),past=all.filter(c=>when(c)&&when(c)<=now-6*36e5).sort((a,b)=>b.fecha.localeCompare(a.fecha));
  const feat=up[0],rest=up.slice(1);
  const card=c=>{const d=when(c),f=cover(c.id);
    return `<button class="ecard" data-act="open" data-id="${esc(c.id)}"><div class="thumb">${f?`<img src="${blob(f)}" alt="">`:`<div><b>${d?d.getDate():'–'}</b><span>${d?MES[d.getMonth()].slice(0,3):'fecha'}</span></div>`}</div>
    <div class="grow"><h4>${esc(c.nombre)}</h4><p class="caption">${esc([d?fFecha(c,1):'',fHora(c)].filter(Boolean).join(' · ')||'Fecha por definir')}</p><p class="label" style="color:var(--wine-text);margin-top:4px" data-cd="${esc(c.id)}">${esc(cd(c))}</p></div></button>`};
  const inst=!standalone()&&!LS.get('instOff',false)?`<div class="install">${I.phone}<p class="grow">${deferredPrompt?'Instálenla en su celular para abrirla como app.':/iphone|ipad/i.test(navigator.userAgent)?'Instálenla: en Safari toquen <b>Compartir</b> y luego <b>Agregar a inicio</b>.':'Instálenla: en el menú del navegador elijan <b>Instalar app</b> o <b>Agregar a pantalla de inicio</b>.'}</p>${deferredPrompt?'<button class="btn sm" data-act="install">Instalar</button>':''}<button class="ibtn" data-act="instOff" aria-label="Ocultar">${I.x}</button></div>`:'';
  return `<header class="hd"><div><h1>Nuestras cenas</h1><p class="caption">De <button class="namebtn" data-act="names">${esc(n.a)} &amp; ${esc(n.b)}</button></p></div><div style="display:flex;gap:4px"><button class="ibtn" data-act="ajustes" aria-label="Ajustes">${I.key}</button><button class="btn sm" data-act="newCena">${I.plus}Nueva</button></div></header>${inst}
  ${feat?`<p class="label secl" style="margin-top:0">Próxima cena</p><button class="ticket feat" data-act="open" data-id="${esc(feat.id)}"><div class="orn" style="width:80px">${GLASSES}</div><p class="kick">${esc(fFecha(feat,1))}${feat.hora?' · '+esc(fHora(feat)):''}</p><h2>${esc(feat.nombre)}</h2><span class="cd" data-cd="${esc(feat.id)}">${esc(cd(feat))}</span><p class="place" style="margin-bottom:0">${esc([feat.lugar,(+feat.personas||2)+' personas'].filter(Boolean).join(' · '))}</p></button>`
   :S.mode==='cargando'?'<p class="empty">Cargando sus cenas…</p>':`<section class="hero"><div class="orn">${GLASSES}</div><h1>Su primera cena</h1><p class="lead">Cuéntennos qué celebran y les damos ideas de menú, tareas y ambientación.</p><div class="acts"><button class="btn gold" data-act="newCena">${I.plus}Crear cena</button></div></section>`}
  ${rest.length?`<p class="label secl">Después</p>${rest.map(card).join('')}`:''}
  ${past.length?`<p class="label secl">Cenas pasadas</p>${past.map(card).join('')}`:''}`}

function topV(title,back,more){return `<div class="top"><button class="ibtn" data-act="${back}" aria-label="Volver" style="color:var(--wine-text)">${I.back}</button><span class="brand grow">${esc(title)}</span>${more?`<button class="ibtn" data-act="${more}" aria-label="Opciones" style="color:var(--ink)">${I.dots}</button>`:''}</div>`}

function dishCard(p,sel,n){
  const likes=(p.la?1:0)+(p.lb?1:0),ings=its('ing').filter(g=>g.plato===p.id).length;
  return `<button class="dish${sel?' sel':''}" data-act="plato" data-id="${esc(p.id)}"><div class="pimg">${p.foto?`<img src="${blob(p.foto)}" alt="" loading="lazy">`:sv(ICON.platillos)}</div>
   <div class="db"><h4>${esc(p.nombre)}</h4><div class="meta">${sel?`<span class="badge gold">${I.check}En el menú</span>`:n>1?'<span class="badge">Opción</span>':''}${likes?`<span class="badge like">${I.heart}${likes}</span>`:''}<span class="badge">${ings} ingr.</span></div></div></button>`}

function sugeridoV(c,sc){
  const menu=TIEMPOS.map(([t])=>sc.find(x=>x.t===t&&!yaAgregada(x))).filter(Boolean);
  if(!menu.length)return '';
  return `<section class="insp" style="margin-top:0"><div class="sh" style="margin-bottom:4px"><h3 style="font-size:26px">Menú sugerido</h3><button class="btn quiet sm" data-act="otraIdea">Otras</button></div><p class="caption" style="margin-bottom:6px">Una idea por tiempo que no tengan todavía.</p>
   ${menu.map(x=>`<div class="sug"><div class="grow"><p class="label">${lab(TIEMPOS,x.t)}</p><h5>${esc(x.n)}</h5><p class="caption">${esc(x.d)}</p></div><button class="ibtn primary" style="width:40px;height:40px" data-act="addIdea" data-i="${x.i}" aria-label="Agregar ${esc(x.n)}">${I.plus}</button></div>`).join('')}
   <div class="acts" style="justify-content:flex-start;margin-top:12px"><button class="btn sm" data-act="addMenu">Agregar los ${menu.length}</button></div></section>`}

function platillosV(){
  const c=cena(),ps=its('plato'),el=new Set(elegidos().map(p=>p.id));
  return `<section class="ticket compact"><p class="kick">${esc(fFecha(c,1))}${c.hora?' · '+esc(fHora(c)):''}</p><h2>${esc(c.nombre)}</h2><span class="cd" data-cd="${esc(S.cur)}">${esc(cd(c))}</span>
   <div class="trow"><div class="stepper"><button data-act="ppl" data-d="-1" aria-label="Menos personas">${I.minus}</button><span><b>${+c.personas||2}</b>personas</span><button data-act="ppl" data-d="1" aria-label="Más personas">${I.plus}</button></div><button class="btn glass sm" data-act="inv">${I.env}Invitar</button></div></section>
  ${ps.length?'':`<div class="note" style="margin:14px 0 0">${I.spark}<span class="grow">¿No saben por dónde empezar? En <b>Ideas</b> hay un menú sugerido para su cena.</span><button class="btn tonal sm" data-act="tab" data-tab="ideas">Ver ideas</button></div>`}
  ${TIEMPOS.map(([t,l])=>{const r=ps.filter(p=>p.tiempo===t),ch=r.some(p=>el.has(p.id));
    const cap=r.length>1?(ch?`${r.length} opciones · ya eligieron`:`${r.length} opciones · elijan una`):r.length===1?'En el menú':'';
    return `<div class="tsh"><h3>${l}</h3><span class="caption">${cap}</span></div>${r.length?`<div class="grid2">${r.map(p=>dishCard(p,el.has(p.id),r.length)).join('')}<button class="addtile" data-act="add" data-k="plato" data-t="${t}">${I.plus}Otra opción</button></div>`
     :`<div class="grid2"><button class="addtile" style="min-height:96px" data-act="add" data-k="plato" data-t="${t}">${I.plus}Agregar ${TLOW[t]}</button><button class="addtile" style="min-height:96px" data-act="ideas" data-t="${t}">${I.spark}Ver ideas</button></div>`}`}).join('')}`}

function ideasTabV(){
  const c=cena(),t=S.ideasT||'';
  if(!c.formato)return `<div class="dt"><h1>Ideas</h1><p class="caption">Cuéntennos el estilo de la cena (motivo, formato y ambiente) y les sugerimos menú, cantidades y ambientación.</p></div><div class="acts" style="justify-content:flex-start;margin:0 4px"><button class="btn" data-act="editCena">${I.spark}Definir estilo</button></div>`;
  const all=scoreIdeas(c,S.seedN),sc=all.filter(x=>!t||x.t===t).filter(x=>x.sc>-50).slice(0,40),am=ambiente(c);
  const tags=[lab(EJ.motivos,c.motivo),lab(EJ.formatos,c.formato),lab(EJ.ambientes,c.ambiente),lab(EJ.temporadas,temp(c)),(+c.personas||2)+' personas'].filter(Boolean);
  return `<div class="dt"><h1>Ideas</h1><div class="meta" style="margin-top:10px">${tags.map(x=>`<span class="badge">${esc(x)}</span>`).join('')}<button class="chip" style="height:26px;font-size:12px" data-act="editCena">${I.edit}Cambiar estilo</button></div></div>
  ${sugeridoV(c,all)}
  <section class="card" style="margin-top:14px"><div class="sh"><h3>Para ${+c.personas||2} personas</h3></div><p class="caption">Cantidades de referencia para no quedarse cortos.</p><div class="guide">${guia(c).map(([v,u,h])=>`<div><b>${esc(v)}</b><span>${esc(u)} · ${esc(h)}</span></div>`).join('')}</div></section>
  <section class="card"><div class="sh"><h3>Ambientación</h3></div><dl class="kv"><dt>Dress code</dt><dd>${esc(c.dress||am.dress)}</dd><dt>Música</dt><dd>${esc(am.musica)}</dd><dt>Mesa</dt><dd>${esc(am.deco)}</dd></dl></section>
  <div class="tsh"><h3>Todas las ideas</h3><span class="caption">Ordenadas para su cena</span></div>
  <div class="filters">${[['','Todo'],...TIEMPOS].map(([k,l])=>`<button class="chip" data-act="ideaT" data-t="${k}" aria-pressed="${(S.ideasT||'')===k}">${l}</button>`).join('')}<button class="chip" data-act="veg" aria-pressed="${S.veg}">${S.veg?I.check:''}Vegetariano</button></div>
  ${sc.map(x=>{const ya=yaAgregada(x);return `<article class="idea"><div class="top2"><div class="grow"><p class="label">${lab(TIEMPOS,x.t)}</p><h4>${esc(x.n)}</h4></div><button class="btn ${ya?'quiet':'tonal'} sm" data-act="addIdea" data-i="${x.i}" ${ya?'disabled':''}>${ya?I.check+'Agregado':I.plus+'Agregar'}</button></div>
   <p class="caption">${esc(x.d)}</p><div class="meta">${[...x.g].map(g=>TAGS[g]?`<span class="badge">${TAGS[g]}</span>`:'').join('')}<span class="badge">Receta para ${x.por}</span></div>
   <details><summary>${x.ing.length} ingredientes</summary><ul>${x.ing.map(g=>`<li><span>${esc(g.n)}</span><span class="num caption">${esc(qty(g.c,g.u))}</span></li>`).join('')}</ul></details></article>`}).join('')||'<p class="empty">No hay ideas con esos filtros.</p>'}`}

const CHEV_R=sv('<path d="M9.5 6l6 6-6 6"/>');
function ingRow(g,f){const q=g.unidad==='al gusto'?'al gusto':qty((+g.cant||0)*f,g.unidad);
  return `<button class="irow" data-act="editIng" data-id="${esc(g.id)}"><span class="grow">${esc(g.nombre)}${g.casa?' <span class="badge">En casa</span>':''}</span><span class="num">${esc(q)}</span>${CHEV_R}</button>`}
const U_MAP={kg:'kg',kilo:'kg',kilos:'kg',kilogramo:'kg',kilogramos:'kg',g:'g',gr:'g',grs:'g',gramo:'g',gramos:'g',ml:'ml',mililitros:'ml',l:'l',lt:'l',lts:'l',litro:'l',litros:'l',taza:'taza',tazas:'taza',cda:'cda',cdas:'cda',cucharada:'cda',cucharadas:'cda',cdta:'cdta',cdtas:'cdta',cucharadita:'cdta',cucharaditas:'cdta',pz:'pz',pza:'pz',pzas:'pz',pieza:'pz',piezas:'pz',manojo:'manojo',manojos:'manojo',lata:'pz',latas:'pz',botella:'pz',botellas:'pz',paquete:'pz',paquetes:'pz',diente:'pz',dientes:'pz'};
const FR={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3};
const PAS_KW=[['Abarrotes y especias',/pan molido|empanizador/],['Carnes y pescados',/pollo|pechuga|res\b|cerdo|lomo|costilla|arrachera|rib ?eye|filete|carne|molida|salm[oó]n|at[uú]n|camar[oó]n|pescado|huachinango|bacalao|mejill|ostion|callo|pulpo|chorizo|tocino|jam[oó]n|salami|pato|pavo|chistorra/],
 ['Lácteos y huevo',/queso|leche|crema|mantequilla|yogur|huevo|yema|burrata|mozzarella|parmesano|ricotta|mascarpone|gruy|panela|cotija|oaxaca|manchego/],
 ['Panadería',/\bpan\b|baguette|bolillo|brioche|tortilla|tostada|soleta|masa quebrada|galleta|muffin|pita/],
 ['Vinos y bebidas',/vino|cerveza|tequila|mezcal|ginebra|ron\b|brandy|licor|refresco|agua mineral|jugo|t[oó]nica|clamato|espumoso|cava|prosecco/],
 ['Abarrotes y especias',/aceite|vinagre|sal\b|pimienta|az[uú]car|harina|arroz|pasta|spaghetti|fideo|frijol|garbanzo|lenteja|salsa|mostaza|mayonesa|miel|chocolate|cacao|caf[eé]|canela|or[eé]gano|comino|paprika|curry|achiote|chile (seco|guajillo|ancho|pasilla|de [aá]rbol)|nuez|almendra|pasas|ajonjol[ií]|consom|caldo|grenetina|vainilla|piloncillo|soya|alcaparra|aceituna|totopo|granola|coco/],
 ['Frutas y verduras',/jitomate|tomate|cebolla|ajo|lim[oó]n|lima|naranja|papa|zanahoria|chile|cilantro|perejil|albahaca|lechuga|espinaca|ar[uú]gula|aguacate|pepino|calabac|calabaza|hongo|champi|pimiento|elote|nopal|betabel|apio|manzana|pera|fresa|uva|mango|pi[ñn]a|pl[aá]tano|durazno|frutos rojos|frambuesa|ar[aá]ndano|jengibre|hierbabuena|menta|romero|tomillo|eneldo|cebollin|esp[aá]rrago|br[oó]coli|coliflor|ejote|r[aá]bano|jícama|jicama|sand[ií]a|mel[oó]n|granada|guayaba|tejocote|ca[ñn]a/]];
function guessPas(n){const t=norm(n);for(const[p,re]of PAS_KW)if(re.test(t))return p;return 'Otros'}
function parseIng(txt){let t=txt.trim().replace(/\s+/g,' '),cant=0,unidad='pz';
  if(/\bal gusto$/i.test(t)){unidad='al gusto';t=t.replace(/\s*al gusto$/i,'')}
  else{const m=t.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?|[½¼¾⅓⅔])\s*([a-záéíóúñ]+\.?)?\s+(?:de\s+)?(.+)$/i)||t.match(/^(\d+(?:[.,]\d+)?)([a-z]+)\s+(?:de\s+)?(.+)$/i);
    if(m){const raw=m[1];cant=FR[raw]!=null?FR[raw]:raw.includes('/')?raw.split(' ').reduce((s,x)=>{if(x.includes('/')){const[a,b]=x.split('/');return s+(+a/+b)}return s+(+x)},0):parseFloat(raw.replace(',','.'));
      const u=m[2]?U_MAP[m[2].toLowerCase().replace('.','')]:null;if(u){unidad=u;t=m[3]}else{t=(m[2]?m[2]+' ':'')+m[3]}}}
  t=t.replace(/^de\s+/i,'');t=t.charAt(0).toUpperCase()+t.slice(1);return {nombre:t,cant:Number.isFinite(cant)?cant:0,unidad,pasillo:guessPas(t)}}
function quickAddIng(input){const v=input.value.trim();if(!v)return;const g=parseIng(v);if(!g.nombre)return;const id=uid();
  const data={cena:S.cur,o:Date.now(),tipo:'ing',plato:S.plato,nombre:g.nombre,cant:g.cant,unidad:g.unidad,pasillo:g.pasillo,casa:false};
  S.items[id]=data;write({t:'up',col:'items',id,data});
  const c=cena(),p=S.items[S.plato]||{},f=(+c.personas||2)/(+p.porciones||2),list=document.querySelector('.ilist');
  if(list){const e=list.querySelector('.iempty');if(e)e.remove();list.insertAdjacentHTML('beforeend',ingRow({id,...data},f));const r=list.lastElementChild;r.classList.add('fresh')}
  const n=document.querySelector('[data-icount]');if(n)n.textContent=its('ing').filter(x=>x.plato===S.plato).length;
  input.value='';input.focus({preventScroll:true});input.scrollIntoView({block:'nearest'});pending=true}
function platoV(){
  const p={id:S.plato,...S.items[S.plato]},c=cena(),n=N(),ings=its('ing').filter(g=>g.plato===p.id),f=(+c.personas||2)/(+p.porciones||2);
  const r=its('plato').filter(q=>q.tiempo===p.tiempo),sel=elegidos().some(q=>q.id===p.id),tl=lab(TIEMPOS,p.tiempo),up=S.up[p.id];
  const pick=`<input type="file" accept="image/*" data-up="${esc(p.id)}" hidden>`;
  const hero=up?`<div class="dhero" style="display:grid;place-items:center"><span class="caption">Subiendo foto…</span></div>`
   :p.foto?`<div class="dhero"><img src="${blob(p.foto)}" alt="Foto de referencia: ${esc(p.nombre)}"><div class="acts"><label class="btn glass sm">Cambiar${pick}</label><button class="btn glass sm" data-act="quitaFoto" data-id="${esc(p.id)}">Quitar</button></div></div>`
   :`<label class="dhero empty">${I.cam}Agregar foto de referencia${pick}</label>`;
  return topV(c.nombre,'closePlato','opPlato')+hero+`<div class="dt"><p class="label">${tl}${r.length>1?` · ${r.length} opciones`:''}</p><h1>${esc(p.nombre)}</h1></div>
  <div class="dact">${r.length>1?`<button class="btn ${sel?'gold':''}" data-act="elegir" data-id="${esc(p.id)}">${sel?I.check+'En el menú':'Elegir para el menú'}</button>`:`<span class="badge gold" style="height:34px;padding:0 14px;font-size:13px">${I.check}En el menú</span>`}
   <button class="chip" data-act="like" data-w="la" data-id="${esc(p.id)}" aria-pressed="${!!p.la}">${I.heart}${esc(n.a)}</button><button class="chip" data-act="like" data-w="lb" data-id="${esc(p.id)}" aria-pressed="${!!p.lb}">${I.heart}${esc(n.b)}</button></div>
  <section class="card"><div class="sh"><h3>Ingredientes <span class="caption" data-icount>${ings.length||''}</span></h3><select class="chip" data-ch="porc" data-id="${esc(p.id)}" aria-label="Porciones de la receta">${opts(Array.from({length:12},(_,i)=>[String(i+1),`Receta para ${i+1}`]),String(+p.porciones||2))}</select></div>
   ${f!==1?`<p class="caption" style="margin:-6px 0 4px">Cantidades ajustadas para ${+c.personas||2} personas.</p>`:''}
   <div class="ilist">${ings.map(g=>ingRow(g,f)).join('')||'<p class="caption iempty" style="padding:4px 0 10px">Escriban abajo lo que lleva la receta; aparece solo en la lista del súper.</p>'}</div>
   <form class="qadd" data-form="qing" autocomplete="off"><input class="field" name="q" type="text" placeholder="Ej. 400 g de salmón, 2 limones, sal al gusto" enterkeyhint="done" autocapitalize="sentences"><button class="ibtn primary" aria-label="Agregar ingrediente">${I.plus}</button></form></section>
  <section class="card"><div class="sh"><h3>Notas o receta</h3></div><textarea class="field area" data-ch="notas" data-id="${esc(p.id)}" placeholder="Pasos, tiempos de horno, link de la receta…">${esc(p.notas||'')}</textarea></section>`}

function tareasV(){
  const t=its('tarea'),dn=t.filter(x=>x.hecho).length;
  return `<section class="card"><div class="sh"><h3>Tareas</h3></div>${prog(dn,t.length,'listas')}
  ${t.length?FASES.map(([f,l])=>{const r=t.filter(x=>(x.fase||'antes')===f);return r.length?`<p class="label grp">${l}</p>`+r.map(x=>`<div class="row"><label class="chk"><input type="checkbox" data-ch="hecho" data-id="${esc(x.id)}" ${x.hecho?'checked':''}><span>${esc(x.texto)}</span></label><button class="chip" data-act="who" data-id="${esc(x.id)}" aria-label="Responsable: ${esc(who(x.quien))}. Tocar para cambiar">${esc(who(x.quien))}</button><button class="ibtn" data-act="del" data-id="${esc(x.id)}" aria-label="Borrar tarea">${I.x}</button></div>`).join(''):''}).join('')
   :`<div class="empty"><p class="caption" style="margin-bottom:12px">Sin tareas todavía.</p><button class="btn tonal sm" data-act="seed">Usar tareas sugeridas</button></div>`}
  <button class="ghostrow" data-act="add" data-k="tarea">${I.plus}Agregar tarea</button></section>`}

function superV(){
  const l=superList(),buy=l.filter(e=>!e.casa),home=l.filter(e=>e.casa),ok=buy.filter(e=>e.ok).length,m=money();
  const row=e=>`<div class="row"><label class="chk"><input type="checkbox" data-ch="buy" data-key="${esc(e.key)}" ${e.ok?'checked':''}><span>${esc(e.nombre)}<span class="sub">${esc(qty(e.cant,e.unidad))} · ${esc(e.de.join(', '))}</span></span></label><button class="chip price${e.precio?'':' none'}" data-act="precio" data-key="${esc(e.key)}" aria-label="Precio de ${esc(e.nombre)}">${e.precio?mxn(e.precio):'$ —'}</button>${e.extra?`<button class="ibtn" data-act="del" data-id="${esc(e.extra)}" aria-label="Borrar">${I.x}</button>`:''}</div>`;
  return `<section class="card"><div class="sh"><h3>Súper</h3><button class="btn tonal sm" data-act="copySuper">${navigator.share?I.share+'Compartir':I.copy+'Copiar'}</button></div>
  <p class="caption" style="margin:-6px 0 14px">Sale sola de los ingredientes de los platillos en el menú, para ${+cena().personas||2} personas.</p>${prog(ok,buy.length,'en el carrito')}
  ${buy.length?PASILLOS.map(p=>{const r=buy.filter(e=>e.pasillo===p).sort((a,b)=>a.ok-b.ok);return r.length?`<p class="label grp">${p}</p>${r.map(row).join('')}`:''}).join(''):'<p class="empty caption">Agreguen ingredientes a sus platillos y aparecerán aquí.</p>'}
  <button class="ghostrow" data-act="add" data-k="extra">${I.plus}Agregar algo más (velas, flores, hielo…)</button>
  ${home.length?`<details style="margin-top:6px"><summary class="label" style="cursor:pointer;min-height:40px;display:flex;align-items:center">Ya lo tenemos en casa (${home.length})</summary>${home.map(e=>`<div class="row"><span class="grow caption">${esc(e.nombre)}</span><span class="num caption">${e.unidad==='al gusto'?'':esc(qty(e.cant,e.unidad))}</span></div>`).join('')}</details>`:''}
  <div class="note">${I.info}<span>Al palomear algo les pregunta cuánto costó y se suma solo a Gastos. Estimado de lo que falta: <b>${mxn(m.est)}</b>${m.sinP?` (${m.sinP} sin precio)`:''}.</span></div></section>`}

function gastosV(){
  const c=cena(),m=money(),pp=m.tot/(+c.personas||2);
  const byc=CATS.map(k=>[k,m.otros.filter(x=>(x.cat||'Otros')===k).reduce((s,x)=>s+(+x.monto||0),0)]).filter(x=>x[1]>0);
  return `<section class="card"><div class="sh"><h3>Gastos</h3>${m.pres?'':`<button class="btn tonal sm" data-act="editCena">Poner presupuesto</button>`}</div>
  <p class="total num" style="font-weight:400">${mxn(m.tot)}</p><p class="caption" style="margin-bottom:14px">${mxn(pp)} por persona${m.pres?` · ${m.tot<=m.pres?'quedan '+mxn(m.pres-m.tot)+' de '+mxn(m.pres):'excedido por '+mxn(m.tot-m.pres)}`:''}</p>
  ${m.pres?`<div class="bar"><i style="width:${pct(m.tot,m.pres)}%;${m.tot>m.pres?'background:#B3261E':''}"></i></div>`:''}
  <div class="lines"><div class="line"><span>Súper <span class="sub">${m.got.length} comprados${m.gotSinP?` · ${m.gotSinP} sin precio`:''}</span></span><b class="num">${mxn(m.sup)}</b></div>
   ${byc.map(([k,v])=>`<div class="line"><span>${esc(k)}</span><b class="num">${mxn(v)}</b></div>`).join('')}
   <div class="line"><span class="caption">Falta por comprar (estimado)${m.sinP?` · ${m.sinP} sin precio`:''}</span><span class="num caption">${mxn(m.est)}</span></div></div></section>
  <section class="card"><div class="sh"><h3>Del súper</h3><button class="btn tonal sm" data-act="tab" data-tab="super">Ver lista</button></div>
   ${m.got.length?m.got.map(e=>`<div class="row"><span class="grow">${esc(e.nombre)}<span class="sub">${esc(qty(e.cant,e.unidad))}</span></span><button class="chip price${e.precio?'':' none'}" data-act="precio" data-key="${esc(e.key)}">${e.precio?mxn(e.precio):'$ —'}</button></div>`).join(''):'<p class="caption">Lo que palomeen en el súper aparecerá aquí con su precio.</p>'}</section>
  <section class="card"><div class="sh"><h3>Otros gastos</h3></div>${m.otros.length?m.otros.slice().reverse().map(x=>`<div class="row"><span class="grow">${esc(x.concepto)}<span class="sub">${esc(x.cat||'Otros')}</span></span><span class="num">${mxn(+x.monto)}</span><button class="ibtn" data-act="del" data-id="${esc(x.id)}" aria-label="Borrar gasto">${I.x}</button></div>`).join(''):'<p class="caption">Lo que no viene del súper: decoración, flores, vino comprado aparte…</p>'}
   <button class="ghostrow" data-act="add" data-k="gasto">${I.plus}Agregar gasto</button></section>`}

function invV(){
  const c=cena(),n=N();
  const msg=`¡Estás invitad@! 🍷 ${c.nombre} — ${fFecha(c)}${c.hora?', '+fHora(c):''}${c.lugar?', en '+c.lugar:''}. Con cariño, ${n.a} y ${n.b}.`;
  return topV(c.nombre,'closeInv')+`<div class="dt"><h1>Invitación</h1><p class="caption">Se arma sola con la fecha, el lugar y el menú elegido.</p></div>
  <section class="card"><div class="invbox"><canvas id="inv" width="1080" height="1350" aria-label="Vista previa de la invitación"></canvas>
   <div class="invctl"><div class="opts" role="group" aria-label="Formato"><button class="chip" data-act="fmt" data-v="post" aria-pressed="${S.inv.fmt==='post'}">Mensaje 4:5</button><button class="chip" data-act="fmt" data-v="story" aria-pressed="${S.inv.fmt==='story'}">Estado 9:16</button><button class="chip" data-act="invmenu" aria-pressed="${S.inv.menu}">${S.inv.menu?I.check:''}Con menú</button></div>
   <button class="btn block" data-act="shareInv">${navigator.canShare?I.share+'Compartir imagen':I.down+'Descargar imagen'}</button>
   <a class="btn wa block" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${I.wa}Abrir WhatsApp con texto</a>
   <button class="btn quiet sm" data-act="editCena">${I.edit}Editar datos de la cena</button></div></div></section>`}

function modalV(){
  const m=S.modal,end=(ok,cancel='Cancelar')=>`<div class="end full"><button type="button" class="btn quiet" data-act="close">${cancel}</button><button class="btn">${ok}</button></div>`,sh=(t,body)=>`<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(t)}"><h3>${t}</h3>${body}</div>`;
  if(m.t==='pareja'){const n=S.cfg.pareja||{};return sh('¿Cómo se llaman?',`<form data-form="pareja" class="fgrid">${L('Tú',`<input class="field" type="text" name="a" value="${esc(n.a||'')}" placeholder="Tu nombre" required>`)}${L('Ella',`<input class="field" type="text" name="b" value="${esc(n.b||'')}" placeholder="Su nombre" required>`)}${end('Guardar')}</form>`)}
  const mrow=(act,ic,t,sub,danger)=>`<button class="${danger?'danger':''}" data-act="${act}">${ic}<span class="grow">${t}${sub?`<small>${sub}</small>`:''}</span></button>`;
  if(m.t==='opciones'){const c=cena();if(m.confirm)return sh('¿Eliminar la cena?',`<p class="caption sub">Se borra «${esc(c.nombre)}» con sus platillos, tareas, súper y gastos. No se puede deshacer.</p><div class="end"><button class="btn quiet" data-act="close">Cancelar</button><button class="btn danger" data-act="delCena">Eliminar cena</button></div>`);
    return sh(esc(c.nombre),`<div class="mlist">${mrow('editCena',I.edit,'Editar detalles','Fecha, personas, estilo, presupuesto')}${mrow('inv',I.env,'Invitación','Imagen para mandar por WhatsApp')}${mrow('tplCena',I.copy,'Usar como plantilla','Nueva cena con este menú y tareas')}${mrow('askDelCena',I.trash,'Eliminar cena','',1)}</div><div class="end"><button class="btn quiet" data-act="close">Cerrar</button></div>`)}
  if(m.t==='opPlato'){const p=S.items[S.plato]||{};if(m.confirm)return sh('¿Eliminar el platillo?',`<p class="caption sub">Se borra «${esc(p.nombre)}» con sus ingredientes. No se puede deshacer.</p><div class="end"><button class="btn quiet" data-act="close">Cancelar</button><button class="btn danger" data-act="delPlato" data-id="${esc(S.plato)}">Eliminar platillo</button></div>`);
    return sh(esc(p.nombre),`<div class="mlist">${mrow('askDelPlato',I.trash,'Eliminar platillo','',1)}</div><div class="end"><button class="btn quiet" data-act="close">Cerrar</button></div>`)}
  if(m.t==='ajustes')return sh('Este dispositivo',`<p class="caption sub">Están conectados a su casa. Para entrar desde otro celular usen el mismo código.</p><div class="end"><button class="btn quiet" data-act="close">Cerrar</button><button class="btn tonal" data-act="salir">Salir en este dispositivo</button></div>`);
  if(m.t==='plato')return sh('Nuevo platillo',`<p class="caption sub">Pueden agregar varias opciones por tiempo y luego elegir una.</p><form data-form="plato" class="fgrid">${L('Nombre',`<input class="field" type="text" name="nombre" placeholder="Ej. Risotto de hongos" required autocomplete="off">`,1)}${L('Tiempo',radios('tiempo',TIEMPOS,m.tiempo||'fuerte'),1)}${L('La receta rinde',`<select class="field" name="porciones">${opts(Array.from({length:12},(_,i)=>[String(i+1),`${i+1} ${i?'porciones':'porción'}`]),'2')}</select>`,1)}${end('Crear platillo')}</form>`);
  if(m.t==='ing'){const p=S.items[S.plato]||{};return sh('Agregar ingrediente',`<p class="caption sub">${esc(p.nombre||'')} · receta para ${+p.porciones||2}. Pueden agregar varios seguidos.</p><form data-form="ing" class="fgrid">${L('Ingrediente',`<input class="field" type="text" name="nombre" placeholder="Ej. Filete de salmón" required autocomplete="off">`,1)}${L('Cantidad',`<input class="field" type="number" name="cant" step="any" min="0" inputmode="decimal" placeholder="Ej. 400">`)}${L('Unidad',`<select class="field" name="unidad">${opts(UNIDADES,m.unidad||'pz')}</select>`)}${L('Pasillo del súper',`<select class="field" name="pasillo">${opts(PASILLOS,m.pasillo||'Frutas y verduras')}</select>`,1)}<div class="end full"><button type="button" class="btn quiet" data-act="close">Listo</button><button class="btn">${I.plus}Agregar</button></div></form>`)}
  if(m.t==='editIng'){const g=S.items[m.id]||{};return sh(esc(g.nombre||'Ingrediente'),`<form data-form="editIng" class="fgrid">${L('Ingrediente',`<input class="field" type="text" name="nombre" value="${esc(g.nombre||'')}" required>`,1)}${L('Cantidad (receta)',`<input class="field" type="number" name="cant" step="any" min="0" inputmode="decimal" value="${g.cant||''}">`)}${L('Unidad',`<select class="field" name="unidad">${opts(UNIDADES,g.unidad||'pz')}</select>`)}${L('Pasillo del súper',`<select class="field" name="pasillo">${opts(PASILLOS,g.pasillo||'Otros')}</select>`,1)}
    <label class="switch full"><span class="grow"><b>Ya lo tenemos en casa</b><span class="caption">No aparece en la lista del súper.</span></span><input type="checkbox" name="casa" ${g.casa?'checked':''}><i></i></label>
    <div class="end full" style="justify-content:space-between"><button type="button" class="btn quiet" style="color:#B3261E" data-act="delIng" data-id="${esc(m.id)}">${I.trash}Eliminar</button><span style="display:flex;gap:8px"><button type="button" class="btn quiet" data-act="close">Cancelar</button><button class="btn">Guardar</button></span></div></form>`)}
  if(m.t==='tarea'){const n=N();return sh('Nueva tarea',`<form data-form="tarea" class="fgrid">${L('Tarea',`<input class="field" type="text" name="texto" placeholder="Ej. Comprar flores" required autocomplete="off">`,1)}${L('¿Cuándo?',radios('fase',FASES,'antes'),1)}${L('¿Quién?',radios('quien',[['ambos','Ambos'],['a',n.a],['b',n.b]],'ambos'),1)}${end('Agregar')}</form>`)}
  if(m.t==='extra')return sh('Agregar al súper',`<p class="caption sub">Para cosas que no son ingredientes de un platillo.</p><form data-form="extra" class="fgrid">${L('Artículo',`<input class="field" type="text" name="nombre" placeholder="Ej. Velas" required autocomplete="off">`,1)}${L('Cantidad',`<input class="field" type="number" name="cant" step="any" min="0" inputmode="decimal" placeholder="Opcional">`)}${L('Precio',`<input class="field" type="number" name="precio" step="any" min="0" inputmode="decimal" placeholder="Opcional">`)}${L('Pasillo',`<select class="field" name="pasillo">${opts(PASILLOS,'Otros')}</select>`,1)}${end('Agregar')}</form>`);
  if(m.t==='gasto')return sh('Nuevo gasto',`<p class="caption sub">Lo del súper se suma solo; aquí van los demás gastos.</p><form data-form="gasto" class="fgrid">${L('Concepto',`<input class="field" type="text" name="concepto" placeholder="Ej. Flores" required autocomplete="off">`,1)}${L('Monto',`<input class="field" type="number" name="monto" step="any" min="0" inputmode="decimal" placeholder="$" required>`,1)}${L('Categoría',radios('cat',CATS,'Decoración'),1)}${end('Agregar')}</form>`);
  if(m.t==='precio'){const e=superList().find(x=>x.key===m.key)||{};return sh(m.ask?'¿Cuánto costó?':'Precio',`<p class="caption sub">${esc(e.nombre||'')}${e.cant?' · '+esc(qty(e.cant,e.unidad)):''}. Se suma a Gastos cuando está palomeado.</p><form data-form="precio" class="fgrid">${L('Precio (MXN)',`<input class="field" type="number" name="precio" step="any" min="0" inputmode="decimal" value="${e.precio||''}" placeholder="$">`,1)}${end('Guardar',m.ask?'Omitir':'Cancelar')}</form>`)}
  if(m.t==='nueva'){const d=m.d,st=m.step,dots=`<div class="steps">${[1,2,3].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;
    const nav=(ok)=>`<div class="end full">${st>1?'<button type="button" class="btn quiet" data-act="wback">Atrás</button>':'<button type="button" class="btn quiet" data-act="close">Cancelar</button>'}<button class="btn">${ok}</button></div>`;
    if(st===1)return sh('¿Qué celebran?',dots+`<form data-form="w1" class="fgrid">${L('Motivo',radios('motivo',EJ.motivos,d.motivo||'pa'),1)}${L('Nombre de la cena',`<input class="field" type="text" name="nombre" value="${esc(d.nombre||'')}" placeholder="Si lo dejan vacío, usamos el motivo">`,1)}${nav('Siguiente')}</form>`);
    if(st===2)return sh('¿Cómo será?',dots+`<form data-form="w2" class="fgrid">${L('Formato',radios('formato',EJ.formatos.map(x=>[x[0],x[1]]),d.formato||'e'),1)}<p class="caption full" style="margin-top:-6px">${EJ.formatos.map(x=>`<b>${x[1]}:</b> ${x[2]}`).join(' · ')}</p>${L('Ambiente',radios('ambiente',EJ.ambientes,d.ambiente||'c'),1)}${nav('Siguiente')}</form>`);
    const others=Object.entries(S.cenas);
    return sh('¿Cuándo y cuántos?',dots+`<form data-form="w3" class="fgrid">${dateF(d.fecha)}${horaF(d.hora||'20:00',d.formato)}${persF(+d.personas||2)}${L('Lugar',`<input class="field" type="text" name="lugar" value="${esc(d.lugar||'')}" placeholder="Nuestra casa">`,1)}
     ${m.from&&S.cenas[m.from]?`<label class="switch full"><span class="grow"><b>Copiar platillos y tareas</b><span class="caption">De «${esc(S.cenas[m.from].nombre)}», con las tareas sin palomear.</span></span><input type="checkbox" name="tpl" value="c:${esc(m.from)}" checked><i></i></label>`
      :(()=>{const ts=tareasSug(d);return `<label class="switch full"><span class="grow"><b>Armar mi lista de tareas</b><span class="caption">${esc(ts.slice(0,2).join(', '))}${ts.length>2?` y ${ts.length-2} más`:''}. Las pueden editar después.</span></span><input type="checkbox" name="tpl" value="sug" checked><i></i></label>`})()}${nav('Crear cena')}</form>`)}
  const c=S.cenas[m.id]||{};
  return sh('Detalles de la cena',`<form data-form="cena" class="fgrid">
  ${L('Nombre',`<input class="field" type="text" name="nombre" value="${esc(c.nombre||'')}" required>`,1)}
  ${dateF(c.fecha)}${horaF(c.hora,c.formato)}
  ${persF(+c.personas||2)}${L('Presupuesto (opcional)',`<input class="field" type="number" name="presupuesto" min="0" step="any" inputmode="numeric" value="${esc(c.presupuesto||'')}" placeholder="$ MXN">`,1)}
  ${L('Motivo',`<select class="field" name="motivo">${opts([['','Sin definir'],...EJ.motivos],c.motivo||'')}</select>`)}${L('Formato',`<select class="field" name="formato">${opts([['','Sin definir'],...EJ.formatos.map(x=>[x[0],x[1]])],c.formato||'')}</select>`)}
  ${L('Ambiente',`<select class="field" name="ambiente">${opts([['','Sin definir'],...EJ.ambientes],c.ambiente||'')}</select>`)}${L('Temporada',`<select class="field" name="temporada">${opts([['','Según la fecha'],...EJ.temporadas],c.temporada||'')}</select>`)}
  ${L('Lugar',`<input class="field" type="text" name="lugar" value="${esc(c.lugar||'')}" placeholder="Nuestra casa">`,1)}
  ${L('Playlist',`<input class="field" type="url" name="playlist" value="${esc(c.playlist||'')}" placeholder="https://open.spotify.com/…">`,1)}
  ${L('Dress code',`<input class="field" type="text" name="dress" value="${esc(c.dress||'')}" placeholder="Elegante casual">`)}${L('Nota',`<input class="field" type="text" name="nota" value="${esc(c.nota||'')}" placeholder="Para los invitados">`)}
  ${end('Guardar')}</form>`)}

function render(){
  pending=false;const a=$('#app');$('#status').textContent=CASA?statusV():'';
  if(!CASA){a.innerHTML=S.gate?gateV():'<p class="empty" style="padding-top:40vh">Cargando…</p>';$('#tabs').hidden=true;$('#modal').innerHTML='';return}
  if(S.cur&&!S.cenas[S.cur]&&S.mode==='ok')S.cur=null;
  if(S.plato&&!S.items[S.plato])S.plato=null;
  if(!S.cur)a.innerHTML=homeV();
  else if(!cena())a.innerHTML='<p class="empty">Cargando…</p>';
  else if(S.view==='inv')a.innerHTML=invV();
  else if(S.plato)a.innerHTML=platoV();
  else a.innerHTML=topV('Mis cenas','back','more')+({platillos:platillosV,ideas:ideasTabV,tareas:tareasV,super:superV,gastos:gastosV}[S.tab]||platillosV)();
  const tb=$('#tabs');tb.hidden=!cena();const fab=S.view?null:S.plato?['qing','Agregar ingrediente']:ADD[S.tab];
  tb.innerHTML=cena()?`<div class="dock">${TABS.map(([k,l])=>`<button data-act="tab" data-tab="${k}" ${S.tab===k&&!S.view?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg><span>${l}</span></button>`).join('')}</div>${fab?`<button class="fab" data-act="add" data-k="${fab[0]}" aria-label="${fab[1]}" title="${fab[1]}">${I.plus}</button>`:''}`:'';
  const mo=$('#modal'),had=mo.dataset.k;const k=S.modal?S.modal.t+(S.modal.step||''):'';mo.innerHTML=S.modal?modalV():'';mo.dataset.k=k;
  if(S.modal&&had!==k){const f=mo.querySelector('input[type=text],input[type=number]');if(f&&matchMedia('(pointer:fine)').matches)setTimeout(()=>f.focus(),60)}
  if(cena()&&S.view==='inv')drawInv();
  if(S.refocus){const el=document.querySelector(S.refocus);if(el)el.focus({preventScroll:true});S.refocus=null}
}

/* ---------- invitación ---------- */
function wrap(x,text,max){const w=String(text).split(/\s+/),out=[];let l='';for(const s of w){const t=l?l+' '+s:s;if(x.measureText(t).width>max&&l){out.push(l);l=s}else l=t}if(l)out.push(l);return out}
function sprig(x,cx,cy,w){x.save();x.translate(cx,cy);x.strokeStyle=x.fillStyle=GOLD;x.lineWidth=2;
  for(const s of[-1,1]){x.beginPath();x.moveTo(s*20,0);x.quadraticCurveTo(s*w*.55,-8,s*w,0);x.stroke();
    for(let i=0;i<6;i++){const px=s*(30+(w-40)*i/5),up=i%2?1:-1;x.save();x.translate(px,-2);x.rotate(s*up*0.7);x.beginPath();x.ellipse(0,up*10,4.5,11,0,0,Math.PI*2);x.fill();x.restore()}}
  x.beginPath();x.moveTo(0,-9);x.lineTo(9,0);x.lineTo(0,9);x.lineTo(-9,0);x.closePath();x.fill();x.restore()}
async function drawInv(){
  const c=cena(),cv=$('#inv');if(!c||!cv)return;const story=S.inv.fmt==='story',W=1080,H=story?1920:1350,n=N(),cid=S.cur;
  try{await Promise.all(['italic 400 100px "Instrument Serif"','400 60px "Instrument Serif"','500 28px Manrope'].map(f=>document.fonts.load(f)))}catch(e){}
  if(cv!==$('#inv')||cid!==S.cur)return;cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#6E1F30');g.addColorStop(1,'#3A0D18');x.fillStyle=g;x.fillRect(0,0,W,H);
  const r=x.createRadialGradient(W/2,H*.32,40,W/2,H*.4,H*.75);r.addColorStop(0,'rgba(255,214,200,.13)');r.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=r;x.fillRect(0,0,W,H);
  x.strokeStyle=GOLD;x.lineWidth=3;x.strokeRect(48,48,W-96,H-96);x.globalAlpha=.6;x.lineWidth=1.2;x.strokeRect(64,64,W-128,H-128);x.globalAlpha=1;
  for(const[px,py]of[[64,64],[W-64,64],[64,H-64],[W-64,H-64]]){x.save();x.translate(px,py);x.rotate(Math.PI/4);x.fillStyle=GOLD;x.fillRect(-8,-8,16,16);x.restore()}
  x.textAlign='center';let y=story?300:190;
  sprig(x,W/2,y,170);y+=story?120:100;
  x.fillStyle='#EBC9C6';x.font='italic 400 46px "Instrument Serif"';x.fillText('Te invitamos a',W/2,y);y+=story?40:24;
  let fs=118,lines;do{x.font=`italic 400 ${fs}px "Instrument Serif"`;lines=wrap(x,c.nombre||'Nuestra cena',W-240);fs-=6}while(lines.length>2&&fs>60);
  x.fillStyle='#FBF3EA';for(const l of lines){y+=fs;x.fillText(l,W/2,y)}
  y+=56;x.strokeStyle=GOLD;x.lineWidth=1.5;x.beginPath();x.moveTo(W/2-170,y);x.lineTo(W/2-20,y);x.moveTo(W/2+20,y);x.lineTo(W/2+170,y);x.stroke();x.save();x.translate(W/2,y);x.rotate(Math.PI/4);x.fillStyle=GOLD;x.fillRect(-6,-6,12,12);x.restore();
  y+=story?110:90;x.fillStyle='#FBF3EA';x.font='400 62px "Instrument Serif"';x.fillText(fFecha(c,1),W/2,y);
  const sb=[fHora(c),c.lugar].filter(Boolean).join('  ·  ');if(sb){y+=58;x.fillStyle='#EBC9C6';x.font='500 30px Manrope';for(const l of wrap(x,sb,W-260).slice(0,2)){x.fillText(l,W/2,y);y+=44}y-=44}
  const el=S.inv.menu?TIEMPOS.map(([t,l])=>[l,elegidos().filter(p=>p.tiempo===t).map(p=>p.nombre)[0]]).filter(v=>v[1]):[];
  if(el.length){y+=story?120:88;x.fillStyle=GOLD;x.font='italic 400 52px "Instrument Serif"';x.fillText('Menú',W/2,y);y+=story?24:10;
    for(const[l,nm]of el){y+=story?62:50;x.fillStyle=GOLD;x.font='600 21px Manrope';x.fillText(l.toUpperCase(),W/2,y);y+=story?50:44;x.fillStyle='#FBF3EA';x.font='400 42px "Instrument Serif"';x.fillText(wrap(x,nm,W-280)[0],W/2,y)}}
  const extra=[c.dress?'Dress code: '+c.dress:'',c.nota].filter(Boolean);
  if(extra.length&&(story||!el.length)){y+=story?110:80;x.fillStyle='#EBC9C6';x.font='italic 400 38px "Instrument Serif"';for(const t of extra){for(const l of wrap(x,t,W-280).slice(0,2)){x.fillText(l,W/2,y);y+=46}}}
  const by=Math.max(y+90,H-(story?230:170));x.fillStyle='#EBC9C6';x.font='italic 400 40px "Instrument Serif"';x.fillText('Con cariño,',W/2,by);
  x.fillStyle=GOLD;x.font='400 64px "Instrument Serif"';x.fillText(`${n.a} & ${n.b}`,W/2,by+70);
  invBlob=null;cv.toBlob(b=>{invBlob=b},'image/png');
}
function slug(s){return norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'cena'}
async function shareInv(){const b=invBlob;if(!b){toast('Preparando la imagen, intenta de nuevo');return}
  const name=`invitacion-${slug(cena().nombre)}.png`,file=new File([b],name,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:cena().nombre});return}catch(e){if(e.name==='AbortError')return}}
  const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Imagen descargada')}

/* ---------- fotos ---------- */
async function shrink(file){try{const bm=await createImageBitmap(file);const k=Math.min(1,1600/Math.max(bm.width,bm.height));const c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',.85))}catch(e){return file}}
async function upFoto(pid,file){
  if(!file)return;if(!navigator.onLine){toast('Necesitan conexión para subir fotos');return}S.up[pid]=1;render();
  try{const b=await shrink(file);const path=`${CASA}/${uid()}.jpg`;const{error}=await sb.storage.from('fotos').upload(path,b,{contentType:'image/jpeg',cacheControl:'31536000',upsert:false});if(error)throw error;upd('items',pid,{foto:path})}
  catch(e){console.log(e);toast('No se pudo subir la foto')}
  finally{delete S.up[pid];render()}}
document.addEventListener('error',e=>{const t=e.target;if(t&&t.matches&&t.matches('.dhero img,.pimg img,.thumb img'))t.style.display='none'},true);

/* ---------- acciones ---------- */
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2400)}
function addItem(d){const id=uid();put('items',id,{cena:S.cur,o:Date.now(),...d});return id}
function tareasSug(c,withFase){const T=NC_TAREAS,set=[T.motivo[c.motivo],T.formato[c.formato],T.ambiente[c.ambiente],T.base].filter(Boolean),out=[],seen=new Set();
  for(const s of set)for(const[f]of FASES)for(const t of(s[f]||[]))if(!seen.has(t)){seen.add(t);out.push(withFase?[t,f]:t)}return out}
function seed(cid,c){let o=Date.now();const all=tareasSug(c,1);for(const[f]of FASES)for(const[t,ff]of all)if(ff===f)put('items',uid(),{cena:cid,tipo:'tarea',texto:t,fase:f,quien:'ambos',hecho:false,o:o++})}
function copyFrom(src,dst){let o=Date.now();const ids={};
  its('tarea',src).forEach(t=>put('items',uid(),{cena:dst,tipo:'tarea',texto:t.texto,fase:t.fase,quien:t.quien,hecho:false,o:o++}));
  its('plato',src).forEach(p=>{const id=uid();ids[p.id]=id;put('items',id,{cena:dst,tipo:'plato',tiempo:p.tiempo,nombre:p.nombre,porciones:p.porciones||2,elegido:!!p.elegido,foto:p.foto||'',notas:p.notas||'',o:o++})});
  its('ing',src).forEach(g=>{if(ids[g.plato])put('items',uid(),{cena:dst,tipo:'ing',plato:ids[g.plato],nombre:g.nombre,cant:g.cant,unidad:g.unidad,pasillo:g.pasillo,casa:false,o:o++})})}
const reduceMo=matchMedia('(prefers-reduced-motion: reduce)');
function transition(dir,update,pair){
  const scroll=()=>scrollTo({top:0});
  if(!document.startViewTransition||reduceMo.matches){update();scroll();if(!reduceMo.matches&&dir&&dir!=='fade'){const a=$('#app');a.classList.remove('anim-fwd','anim-back');void a.offsetWidth;a.classList.add('anim-'+dir)}return}
  const de=document.documentElement;de.dataset.dir=dir||'fade';
  if(pair&&pair[0])pair[0].style.viewTransitionName=pair[2];
  let t;try{t=document.startViewTransition(()=>{update();scroll();if(pair){const n=document.querySelector(pair[1]);if(n)n.style.viewTransitionName=pair[2]}})}catch(e){update();scroll();return}
  t.finished.finally(()=>{document.querySelectorAll('[style*="view-transition-name"]').forEach(e=>e.style.viewTransitionName='');delete de.dataset.dir})}
const go=(tab)=>{S.tab=tab;S.plato=null;S.view=null;S.confirm=false;remember();render();scrollTo({top:0})};

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id,it=id&&S.items[id];
  if(a==='open'){transition('fwd',()=>{S.cur=id;S.tab='platillos';S.plato=null;S.view=null;remember();render()},[b,'.ticket.compact','cena-card'])}
  else if(a==='back'){const cid=S.cur;transition('back',()=>{S.cur=null;S.plato=null;S.view=null;remember();render()},[$('.ticket.compact'),`[data-act=open][data-id="${CSS.escape(cid||'')}"]`,'cena-card'])}
  else if(a==='tab'){if(b.dataset.tab===S.tab&&!S.plato&&!S.view)scrollTo({top:0,behavior:'smooth'});else transition('fade',()=>{S.tab=b.dataset.tab;S.plato=null;S.view=null;remember();render()})}
  else if(a==='plato'){transition('fwd',()=>{S.plato=id;render()},[b.querySelector('.pimg'),'.dhero','plato-img'])}
  else if(a==='closePlato'){const pid=S.plato;transition('back',()=>{S.plato=null;render()},[$('.dhero'),`.dish[data-id="${CSS.escape(pid||'')}"] .pimg`,'plato-img'])}
  else if(a==='ideas'){S.ideasT=b.dataset.t||'';go('ideas')}
  else if(a==='ideaT'){S.ideasT=b.dataset.t;render()}
  else if(a==='qpick'){const f=b.closest('form'),inp=f&&f.querySelector(`input[name=${b.dataset.n}]`);if(inp){inp.value=b.dataset.v;syncPick(inp)}}
  else if(a==='editIng'&&it){S.modal={t:'editIng',id};render()}
  else if(a==='delIng'&&it){S.modal=null;del('items',id);toast('Ingrediente eliminado')}
  else if(a==='more'){S.modal={t:'opciones'};render()}
  else if(a==='opPlato'){S.modal={t:'opPlato'};render()}
  else if(a==='askDelCena'){S.modal={t:'opciones',confirm:1};render()}
  else if(a==='askDelPlato'){S.modal={t:'opPlato',confirm:1};render()}
  else if(a==='inv'){S.modal=null;transition('fwd',()=>{S.view='inv';S.plato=null;render()})}
  else if(a==='closeInv'){transition('back',()=>{S.view=null;render()})}
  else if(a==='veg'){S.veg=!S.veg;render()}
  else if(a==='otraIdea'){S.seedN++;render()}
  else if(a==='addIdea'){addIdea(IDEAS[+b.dataset.i])}
  else if(a==='addMenu'){const sc=scoreIdeas(cena(),S.seedN);const menu=TIEMPOS.map(([t])=>sc.find(x=>x.t===t&&!yaAgregada(x))).filter(Boolean);menu.forEach(x=>addIdea(x,true));toast(`${menu.length} platillos agregados con sus ingredientes`)}
  else if(a==='add'&&b.dataset.k==='qing'){const q=document.querySelector('form[data-form=qing] input');if(q){q.scrollIntoView({block:'center',behavior:'smooth'});q.focus({preventScroll:true})}}
  else if(a==='add'){S.modal={t:b.dataset.k,tiempo:b.dataset.t};render()}
  else if(a==='newCena'){S.modal={t:'nueva',step:1,d:{}};render()}
  else if(a==='tplCena'){const c=cena();S.modal={t:'nueva',step:1,d:{motivo:c.motivo,formato:c.formato,ambiente:c.ambiente,personas:c.personas,lugar:c.lugar},from:S.cur};render()}
  else if(a==='wback'){S.modal.step--;render()}
  else if(a==='editCena'){S.modal={t:'cena',id:S.cur};render()}
  else if(a==='names'){S.modal={t:'pareja'};render()}
  else if(a==='ajustes'){S.modal={t:'ajustes'};render()}
  else if(a==='salir'){S.modal=null;sb.auth.signOut().finally(()=>{CASA=null;LS.set('casa',null);S.gate='entrar';render()})}
  else if(a==='install'){if(deferredPrompt){deferredPrompt.prompt();deferredPrompt.userChoice.finally(()=>{deferredPrompt=null;render()})}}
  else if(a==='instOff'){LS.set('instOff',true);render()}
  else if(a==='close'){S.modal=null;render()}
  else if(a==='precio'){S.modal={t:'precio',key:b.dataset.key};render()}
  else if(a==='ppl'){const p=Math.max(1,Math.min(60,(+cena().personas||2)+ +b.dataset.d));upd('cenas',S.cur,{personas:p})}
  else if(a==='who'&&it)upd('items',id,{quien:{ambos:'a',a:'b',b:'ambos'}[it.quien||'ambos']});
  else if(a==='casa'&&it)upd('items',id,{casa:!it.casa});
  else if(a==='del'&&it)del('items',id);
  else if(a==='delPlato'&&it){its('ing').filter(g=>g.plato===id).forEach(g=>del('items',g.id));S.plato=null;S.modal=null;del('items',id);toast('Platillo eliminado')}
  else if(a==='like'&&it)upd('items',id,{[b.dataset.w]:!it[b.dataset.w]});
  else if(a==='elegir'&&it){if(it.elegido)upd('items',id,{elegido:false});else{its('plato').filter(p=>p.tiempo===it.tiempo&&p.id!==id&&p.elegido).forEach(p=>upd('items',p.id,{elegido:false}));upd('items',id,{elegido:true});toast('Agregado al menú')}}
  else if(a==='quitaFoto'&&it)upd('items',id,{foto:''});
  else if(a==='seed')seed(S.cur,cena());
  else if(a==='askDel'){S.confirm=true;render()}
  else if(a==='noDel'){S.confirm=false;render()}
  else if(a==='delCena'){const cid=S.cur;Object.entries(S.items).filter(([,x])=>x.cena===cid).forEach(([k])=>del('items',k));S.cur=null;S.modal=null;S.view=null;remember();del('cenas',cid);toast('Cena eliminada')}
  else if(a==='fmt'){S.inv.fmt=b.dataset.v;render()}
  else if(a==='invmenu'){S.inv.menu=!S.inv.menu;render()}
  else if(a==='shareInv')shareInv();
  else if(a==='copySuper'){const l=superList().filter(x=>!x.casa&&!x.ok);const txt=`Súper · ${cena().nombre}\n`+PASILLOS.map(p=>{const r=l.filter(x=>x.pasillo===p);return r.length?`\n${p}\n`+r.map(x=>`• ${x.nombre}${x.unidad==='al gusto'?'':' — '+qty(x.cant,x.unidad)}`).join('\n'):''}).join('');
    if(navigator.share)navigator.share({text:txt}).catch(()=>{});else navigator.clipboard.writeText(txt).then(()=>toast('Lista copiada'),()=>toast('No se pudo copiar'))}
});
function syncPick(inp){const pv=inp.closest('form').querySelector(`[data-pv=${inp.name}]`);if(pv)pv.textContent=inp.value?(inp.name==='fecha'?fFecha({fecha:inp.value},1):fHora({hora:inp.value})):(inp.name==='fecha'?'Elegir fecha':'Elegir hora');
  inp.closest('div').querySelectorAll('[data-act=qpick]').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.v===inp.value)))}
document.addEventListener('click',e=>{const l=e.target.closest('label.pick');if(!l)return;const inp=l.querySelector('input');if(inp&&inp.showPicker&&e.target!==inp){e.preventDefault();try{inp.showPicker()}catch(x){inp.focus()}}});
document.addEventListener('input',e=>{if(e.target.dataset.ch==='pick')syncPick(e.target)});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.ch==='pick'){syncPick(e.target);return}});
document.addEventListener('change',e=>{
  const t=e.target,ch=t.dataset.ch,id=t.dataset.id;
  if(t.dataset.up){upFoto(t.dataset.up,t.files&&t.files[0]);t.value='';return}
  if(!ch)return;
  if(ch==='hecho')upd('items',id,{hecho:t.checked});
  else if(ch==='porc')upd('items',id,{porciones:+t.value});
  else if(ch==='pas')upd('items',id,{pasillo:t.value});
  else if(ch==='notas')upd('items',id,{notas:t.value});
  else if(ch==='buy'){const k=t.dataset.key,e2=superList().find(x=>x.key===k);setCompra(k,{ok:t.checked});if(t.checked&&e2&&!e2.precio){S.modal={t:'precio',key:k,ask:true};render()}}
});
document.addEventListener('submit',async e=>{
  const f=e.target,k=f.dataset.form;if(!k)return;e.preventDefault();const v=Object.fromEntries(new FormData(f));
  for(const key in v)if(typeof v[key]==='string')v[key]=v[key].trim();
  if(k==='codigo'){const btn=f.querySelector('button'),err=$('#gerr');btn.disabled=true;err.textContent='';
    try{await entrar(v.codigo)}catch(x){const msg=String(x&&x.message||x);err.textContent=msg.includes('codigo_incorrecto')?'Ese código no es el de su casa.':msg.includes('demasiados')?'Demasiados intentos. Esperen unos minutos.':msg.includes('codigo_corto')?'El código debe tener al menos 6 caracteres.':navigator.onLine?'No se pudo entrar. Intenten de nuevo.':'Sin conexión. Conéctense para entrar la primera vez.'}
    btn.disabled=false;return}
  if(k==='pareja'){put('config','pareja',{a:v.a,b:v.b});S.modal=null;render();return}
  if(k==='w1'){Object.assign(S.modal.d,{motivo:v.motivo,nombre:v.nombre});S.modal.step=2;render();return}
  if(k==='w2'){Object.assign(S.modal.d,{formato:v.formato,ambiente:v.ambiente});S.modal.step=3;render();return}
  if(k==='w3'){const d={...S.modal.d,fecha:v.fecha,hora:v.hora,personas:Math.max(1,+v.personas||2),lugar:v.lugar};
    const id=uid(),am=NC_AMBIENTE[d.ambiente]||{};const nombre=d.nombre||`${lab(EJ.motivos,d.motivo)}${d.fecha?' · '+fFecha({fecha:d.fecha}):''}`;
    const doc={nombre,motivo:d.motivo,formato:d.formato,ambiente:d.ambiente,fecha:d.fecha,hora:d.hora,personas:d.personas,lugar:d.lugar,presupuesto:0,playlist:'',dress:am.dress||'',nota:'',o:Date.now()};
    S.modal=null;put('cenas',id,doc);if(v.tpl==='sug')seed(id,doc);else if(v.tpl&&v.tpl.startsWith('c:'))copyFrom(v.tpl.slice(2),id);S.cur=id;go('platillos');return}
  if(k==='cena'){const d={nombre:v.nombre,fecha:v.fecha,hora:v.hora,personas:Math.max(1,+v.personas||2),presupuesto:+v.presupuesto||0,motivo:v.motivo,formato:v.formato,ambiente:v.ambiente,temporada:v.temporada,lugar:v.lugar,playlist:v.playlist,dress:v.dress,nota:v.nota};S.modal=null;upd('cenas',S.cur,d);return}
  if(k==='qing'){quickAddIng(f.querySelector('input[name=q]'));return}
  if(k==='editIng'){const id=S.modal.id;S.modal=null;upd('items',id,{nombre:v.nombre,cant:+v.cant||0,unidad:v.unidad,pasillo:v.pasillo,casa:!!v.casa});return}
  if(k==='precio'){const key=S.modal.key;S.modal=null;setCompra(key,{precio:+v.precio||0});return}
  if(k==='ing'){addItem({tipo:'ing',plato:S.plato,nombre:v.nombre,cant:+v.cant||0,unidad:v.unidad,pasillo:v.pasillo,casa:false});S.modal={t:'ing',unidad:v.unidad,pasillo:v.pasillo};S.refocus='#modal input[name=nombre]';toast(`${v.nombre} agregado`);render();return}
  S.modal=null;
  if(k==='plato'){const pid=addItem({tipo:'plato',tiempo:v.tiempo||'fuerte',nombre:v.nombre,porciones:+v.porciones||2,elegido:false});S.plato=pid;render();scrollTo({top:0})}
  else if(k==='tarea')addItem({tipo:'tarea',texto:v.texto,fase:v.fase||'antes',quien:v.quien||'ambos',hecho:false});
  else if(k==='extra')addItem({tipo:'extra',nombre:v.nombre,cant:+v.cant||0,unidad:'',pasillo:v.pasillo,precio:+v.precio||0,ok:false});
  else if(k==='gasto')addItem({tipo:'gasto',concepto:v.concepto,monto:+v.monto||0,cat:v.cat||'Otros'});
  render();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.modal){S.modal=null;render()}});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'){S.modal=null;render()}});
setInterval(()=>document.querySelectorAll('[data-cd]').forEach(el=>{const c=S.cenas[el.dataset.cd];if(c)el.textContent=cd(c)}),30000);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;render()});

/* ---------- arranque ---------- */
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);
async function session(){try{const{data}=await withTimeout(sb.auth.getSession(),6000);return data&&data.session?'si':'no'}catch(e){console.log('sesion',e);return 'error'}}
async function entrar(codigo){
  if(await session()!=='si'){const r=await withTimeout(sb.auth.signInAnonymously(),10000);if(r.error)throw r.error}
  const{data,error}=await withTimeout(sb.rpc('entrar',{codigo}),10000);if(error)throw error;
  await start(data)}
let starting=0;
async function start(casa){const run=++starting;CASA=casa;LS.set('casa',casa);const c=LS.get('cache:'+casa,null);if(c){S.cenas=c.cenas||{};S.items=c.items||{};S.cfg=c.cfg||{};S.mode='ok'}else S.mode='cargando';render();
  if(!navigator.onLine)return;
  const st=await session();if(run!==starting)return;
  if(st==='no'){CASA=null;LS.set('casa',null);S.gate='entrar';S.gateMsg='Su sesión en este dispositivo terminó. Escriban de nuevo el código de la casa.';render();return}
  if(st==='error'){S.mode='error';render();return}
  try{await withTimeout(loadAll(),12000)}catch(e){console.log(e);S.mode=c?'ok':'error';render()}
  subscribe();flush();
  if(!S.cfg.pareja)setTimeout(()=>{if(CASA&&!S.cfg.pareja&&!S.modal){S.modal={t:'pareja'};render()}},800)}
async function boot(){
  if(!window.supabase||!CFG.url){window.ncFatal&&window.ncFatal('No se pudo cargar la app. Revisen su conexión.');return}
  sb=supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'nc-auth',lock:async(name,timeout,fn)=>await fn()}});
  const saved=LS.get('casa',null);
  if(saved){await start(saved);return}
  try{
    if(await session()==='si'){const{data}=await withTimeout(sb.from('miembros').select('casa').limit(1),8000);if(data&&data[0]){await start(data[0].casa);return}}
    const{data}=await withTimeout(sb.rpc('hay_casa'),5000);S.gate=data?'entrar':'nueva'
  }catch(e){console.log(e);S.gate='entrar';S.gateMsg=navigator.onLine?'No pudimos conectar. Intenten de nuevo en un momento.':'Sin conexión. Conéctense para entrar la primera vez.'}
  render()}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
boot().catch(e=>{console.log(e);window.ncFatal&&window.ncFatal('No se pudo abrir la app: '+(e&&e.message||e))});
})();
