'use strict';
(()=>{
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const root=$('#app'),modal=$('#modal'),seed=$('#seed'),privateView=!!seed;
const paths={
  calendar:'M6 4h12a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM7 2v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2',
  map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17',
  ticket:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2',
  food:'M4 2v6a3 3 0 0 0 6 0V2M7 2v20M20 2q-5 3-5 11h5m0-11v20',
  coffee:'M3 7h14v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 8h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.4',
  share:'M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0m14-7a3 3 0 1 1-6 0 3 3 0 1 1 6 0m0 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7.6 10.6l8.8-4.2m-8.8 7 8.8 4.2',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  plane:'M3 10l1-2 8 1 4.5-5C20 1 23 4 20 7.5L15 12l1 8-2 1-4-6-4 3v3l-2 1-1-3-2-2 1-2 3 .3 3-3z',
  train:'M5 15V6q0-4 4-4h6q4 0 4 4v9q0 3-3 3H8q-3 0-3-3zM5 6h14m-14 5h14m-7-5v5M9 14.5h.3m5.4 0h.3M8 18l-3 4m11-4 3 4M7 20h10',
  home:'M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9',
  walk:'M16 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M6 13l1-3 5-2 4 5h4M12 9l-2 6 5 2 1 5m-6-7-2 5-4 1',
  sun:'M2 18h20m-16 3h12M6 15a6 6 0 0 1 12 0M12 2v3M4 6l2 2m12 0 2-2M2 13h1m18 0h1',
  waves:'M2 6q2.5 3 5 0t5 0 5 0 5 0M2 12q2.5 3 5 0t5 0 5 0 5 0M2 18q2.5 3 5 0t5 0 5 0 5 0',
  landmark:'M2 8l10-6 10 6zM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
  art:'M12 2a10 10 0 1 0 0 20q4-1 2-4c-2-4 2-4 4-4q4 0 4-4C22 6 17 2 12 2M8 8h.4m4-2h.4m4 3h.4M6 13h.4',
  car:'M3 12l3-7h12l3 7v7H3zM3 12h18M6 15.5h1m10 0h1M5 19v2m14-2v2M2 9h2m16 0h2',
  bag:'M4 7h16l1 14H3L4 7zM8 10V6a4 4 0 0 1 8 0v4',
  music:'M9 17V5l12-3v13M9 17.5c0 4-7.5 5-7 1s7-4.5 7-1zm12-3c0 4-7.5 5-7 1s7-4.5 7-1zM9 9l12-3',
  route:'M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 5h9a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h9',
  plus:'M12 5v14M5 12h14',edit:'M15 5l4 4m-16 12 5-1L21 7a2.8 2.8 0 0 0-4-4L4 16z',x:'M5 5l14 14m0-14L5 19',
  check:'M4 12l5 5L20 6',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2M16 5V4q0-2-2-2H5Q2 2 2 5v9q0 2 2 2h1',
  phone:'M3 7q-1-4 2-4h3l2 5-2 2q2 4 6 6l2-2 5 2v3q0 3-4 2Q5 18 3 7Z',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20m0-20q9 10 0 20',
  down:'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5',up:'M4 15v5h16v-5M12 15V3m-5 5 5-5 5 5',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',key:'M14 9a5.5 5.5 0 1 1 1 3L6 21H3v-4h3v-3h3z',
  alert:'M12 4 2 21h20zM12 10v4m0 3v.2',heart:'M12 21C9 18 2 13 2 8c0-6 7-8 10-3 3-5 10-3 10 3 0 5-7 10-10 13z',
  list:'M9 6h12M9 12h12M9 18h12M2 5l1 1 3-3m-4 8 1 1 3-3m-4 8 1 1 3-3',
  book:'M12 6q-4-4-10-2v15q6-2 10 2 4-4 10-2V4q-6-2-10 2zm0 0v15',
  mail:'M3 5h18v14H3zM3 5l9 8 9-8',dots:'M5 12h.2M12 12h.2M19 12h.2',
  print:'M6 9V3h12v6M6 18H2V9h20v9h-4M6 14h12v7H6z'
}
const icon=(key,s=20)=>'<svg width="'+s+'" height="'+s+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[key]||paths.pin)+'"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=encodeURIComponent;
const categories={plane:'Volo',train:'Treno',home:'Casa',walk:'Passeggiata',sun:'Luce e tramonto',food:'Ristorante',coffee:'Caffè',landmark:'Monumento',art:'Museo',waves:'Lungomare',car:'Taxi',bag:'Acquisti e bagagli',music:'Spettacolo',pin:'Altro'};
const labels={retry:'Da ricontattare',open:'Apertura confermata',ok:'Confermato',fixed:'Orario fissato',wait:'In attesa',check:'Da verificare',free:'Senza prenotazione',plan:'In programma',optional:'Facoltativo'};
const colors={retry:'phone',open:'check',ok:'check',fixed:'clock',check:'alert',wait:'mail',free:'walk',plan:'calendar',optional:'plus'};
const menus=[['map','Itinerario','Viaggio'],['ticket','Prenotazioni','Prenotazioni'],['food','A tavola','A tavola'],['info','Info utili','Info']];
const shortdays=['Mar','Mer','Gio','Ven','Sab','Dom'], longdays=['Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
const asset='./sole.svg';
let trip,base,day=0,page=0,filter='all',changeTimer,editIndex=-1,viewKey,unlockCode,localPending=false,busy=false,conflict=null,backupNote='';
const get=id=>trip.places[id]||{name:'',address:''};
const current=()=>trip.days[day];
const all=()=>trip.days.flatMap((d,i)=>d.events.map(e=>({...e,i})));
const find=id=>all().find(e=>e.id===id);
const short=i=>(i<3?i+29:i-2)+(i<3?' dic':' gen');
const full=i=>longdays[i]+' '+(i<3?i+29:i-2)+(i<3?' dicembre':' gennaio');
const tip=()=>day===3?('Partite verso Plaza de España entro le 11:25. '+(find('cap').place==='cappuccino'?'Apertura del Cappuccino confermata, senza prenotazione. ':'Per la colazione il Cappuccino ha confermato l’apertura e resta una valida alternativa. ')+(find('pranzoT').status==='ok'?'Il pranzo a Triana è confermato.':'Per il pranzo controllate le risposte dei tre locali di Triana.')):current().tip;
const isBooking=e=>['retry','ok','open','fixed','wait','check'].includes(e.status);
const safeWeb=s=>/^https:\/\/[a-z0-9]/i.test(s||'')?s:'';
const attr=(action,id='')=>' data-action="'+action+'" data-id="'+esc(id)+'"';
const btn=(a,t,ic='',id='',cls='btn')=>'<button type="button" class="'+cls+'"'+attr(a,id)+'>'+(ic?icon(ic,18):'')+esc(t)+'</button>';
const ib=(a,label,ic,id='',cls='icon-btn')=>'<button type="button" class="'+cls+'" aria-label="'+esc(label)+'" title="'+esc(label)+'"'+attr(a,id)+'>'+icon(ic)+'</button>';
const link=(url,content,cls='btn',label='')=>'<a class="'+cls+'" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'"'+(label?' aria-label="'+esc(label)+'" title="'+esc(label)+'"':'')+'>'+content+'</a>';
const pin=p=>(p.pin||p.address||p.name)+', España';
const maps=p=>'https://www.google.com/maps/search/?api=1&query='+enc(pin(p));
function route(ids,mode='walking'){
  let pts=ids.map(t=>t.startsWith('@')?find(t.slice(1))?.place:t).filter(x=>trip.places[x]).map(id=>pin(get(id)));
  let target=pts.pop(),start=pts.shift();
  return 'https://www.google.com/maps/dir/?api=1&destination='+enc(target||'Sevilla, España')+(start?'&origin='+enc(start):'')+(pts.length?'&waypoints='+enc(pts.join('|')):'')+'&travelmode='+mode;
}
function status(s){return '<span class="badge '+s+'">'+icon(colors[s],14)+esc(labels[s])+'</span>'}
function toast(txt){let t=$('#toast');t.textContent=txt;t.classList.add('show');clearTimeout(changeTimer);changeTimer=setTimeout(()=>t.classList.remove('show'),3700)}
function show(title,html,wide=false){
  if(modal.open)modal.close();
  modal.className=wide?'wide':'';
  modal.innerHTML='<div class="mtop"><h2 id="modal-heading">'+esc(title)+'</h2>'+ib('close','Chiudi','x')+'</div><div class="mbody">'+html+'</div>';
  modal.showModal(); modal.scrollTop=0; modal.querySelector('.mtop button').focus({preventScroll:true});
}
async function copy(txt){
  try{await navigator.clipboard.writeText(txt);toast('Testo copiato')}catch{
    show('Copia il testo','<textarea class="copybox" readonly>'+esc(txt)+'</textarea>');$('.copybox').select()
  }
}
function poster(i){return '<div class="poster p'+i+'" role="img" aria-label="'+esc(trip.days[i].caption)+'"></div>'}
function header(){
 const number=all().filter(e=>['retry','wait'].includes(e.status)).length;
 return '<header><div class="wrap head"><button type="button" class="brand"'+attr('home')+'><img width="42" height="42" alt="" src="'+asset+'">'+esc(trip.names)+'</button><nav aria-label="Sezioni principali">'+menus.map(([ic,label,m],i)=>'<button type="button"'+attr('page',i)+' aria-current="'+(page===i?'page':'false')+'">'+icon(ic,20)+'<span class="desk">'+label+'</span><span class="mob">'+m+'</span>'+(i===1&&number?'<span class="pending" aria-label="'+number+' da seguire"></span>':'')+'</button>').join('')+'</nav><div class="htools"><button class="btn share"'+attr('share')+'>'+icon('share',18)+'Condividi</button></div></div></header>'
}
function hero(){return '<div class="hero"><div class="intro"><div class="eyebrow cities">Málaga <b>•</b> Siviglia</div><h1>Andalusia</h1><p>'+icon('calendar',18)+(trip?esc(trip.dates):'Itinerario privato')+'</p></div></div>'}
function dates(){
  return '<div class="datebar"><div class="dates" role="group" aria-label="Scegli giorno">'+trip.days.map((d,i)=>'<button type="button"'+attr('day',i)+' aria-label="'+full(i)+', '+esc(d.city)+'" aria-pressed="'+(day===i)+'"><span class="dn">'+shortdays[i]+'<span> '+short(i).split(' ')[0]+'<span class="dmonth"> '+short(i).split(' ')[1]+'</span></span></span><span class="dplace">'+esc(i===2?'Trasferimento':d.city)+'</span></button>').join('')+'</div></div>'
}
function timelineEvent(e){
 let p=get(e.place);
 return '<article class="event" id="e-'+esc(e.id)+'"><time>'+esc(e.at)+'</time><span class="disc '+e.kind+'">'+icon(e.kind,21)+'</span><div class="evbody"><div class="evname"><button class="titlebtn"'+attr('detail',e.id)+'>'+esc(e.title)+'</button>'+(e.status!=='plan'?status(e.status):'')+'</div><div class="via">'+esc(e.via)+'</div><p>'+esc(e.note)+'</p><div class="evbottom">'+link(maps(p),icon('pin',16)+esc(p.address),'address')+link(route([e.place],e.mode||'walking'),icon('route',16)+'Indicazioni Google Maps','textbtn direz')+(e.list?btn(e.list,e.list==='spesa'?'Lista della spesa':'Info deposito','list','','textbtn'):'')+ticketButton(e.id)+(e.status==='retry'?btn('detail','Contatti e frase in spagnolo','phone',e.id,'textbtn'):'')+(e.cafe?btn('cafes','Scegli caffetteria','coffee','','textbtn'):'')+(e.choose||e.alts?btn('detail',e.choose?'Scegli il locale':'Alternativa','list',e.id,'textbtn'):'')+'</div></div><div class="evtools">'+ib('detail','Dettagli e modifica · '+e.title,'edit',e.id)+'</div></article>'
}
function routeBox(){return '<section class="panel routes" >'+poster(day)+'<div class="rinside"><div class="sectionline"><h3>'+icon('route',22)+'Percorsi del giorno</h3></div><p class="muted small">Apri le indicazioni in Google Maps.</p>'+current().routes.map(r=>link(route(r.ids,r.mode),icon(r.mode==='walking'?'walk':r.mode==='driving'?'car':'train',18)+'<span>'+esc(r.name)+'</span>'+icon('map',17),'route-link')).join('')+'</div></section>'}
function itinerary(){
 let d=current();
 return hero()+dates()+'<section id="schedule"><div class="day-head"><div><div class="eyebrow">Giorno 0'+(day+1)+' · '+full(day)+'</div><h2>'+esc(d.title)+'</h2></div><div class="dateacts">'+btn('routes','Percorsi','route','','btn mobilebutton')+btn('add','Aggiungi tappa','plus')+'</div></div><div class="columns"><div class="timeline">'+d.events.map(timelineEvent).join('')+'<div class="endday">'+btn('add','Aggiungi tappa','plus','','textbtn')+(day<5?btn('day','Domani · '+short(day+1),'calendar',day+1,'btn primary'):btn('home','Torna al 29 dic','calendar','','btn primary'))+'</div></div><aside>'+routeBox()+'<div class="memo"><h3>'+icon('sun')+'Da ricordare</h3><p>'+esc(tip())+'</p></div>'+btn('daytext','Condividi la giornata','share','','btn block')+'</aside></div></section>'
}
function grouped(events,meal=false){
 return trip.days.map((d,i)=>{
   let items=events.filter(e=>e.i===i);
   if(!items.length)return '';
   return '<section class="bookgroup"><div class="grouptop">'+poster(i)+'<div><div class="eyebrow">'+esc(d.city)+'</div><h3>'+full(i)+'</h3></div></div>'+items.map(e=>{
    let p=get(e.place);
    return '<div class="bookentry"><time>'+esc(e.at)+'</time><div><button class="titlebtn"'+attr('detail',e.id)+'>'+esc(e.choose&&e.status==='ok'?p.name:e.title)+'</button><div class="small">'+esc((e.choose&&e.status==='wait'?'Tre richieste inviate':p.address))+'</div>'+(meal?'<p>'+esc(e.note)+'</p>':'')+'<div class="inline">'+status(e.status)+ticketButton(e.id)+(e.cafe?btn('cafes','Scegli caffetteria','coffee','','textbtn'):'')+link(maps(p),icon('pin',16)+'Google Maps','textbtn')+'</div></div>'+ib('detail','Gestisci '+e.title,'edit',e.id)+'</div>'
   }).join('')+'</section>'
 }).join('')||'<p class="empty">Nessuna tappa con questo stato.</p>'
}
function bookings(){
 let items=all().filter(isBooking);
 const matches=(e,k)=>k==='all'||e.status===k||(k==='ok'&&e.status==='open');
 let opts=[['all','Tutte'],['retry','Da ricontattare'],['wait','In attesa'],['check','Da verificare'],['ok','Confermate'],['fixed','Orari fissi']];
 return '<div class="subpage"><div class="eyebrow">Il viaggio per due</div><h1>Prenotazioni</h1><p class="lead">Apri una tappa per aggiornare la risposta, l’orario o il locale.</p><div class="wallet-bar"><div><h3>'+icon('ticket',23)+'I nostri biglietti</h3><span class="small">'+(needed()?needed()+' documenti da sbloccare':documents.length?documents.length+' documenti disponibili':'PDF e immagini delle vostre tappe')+'</span></div>'+btn('wallet','Apri biglietti','','','btn primary')+'</div><div class="filters">'+opts.map(([k,t])=>'<button class="btn" aria-pressed="'+(k===filter)+'"'+attr('filter',k)+'>'+t+' · '+items.filter(e=>matches(e,k)).length+'</button>').join('')+'</div><div class="groups">'+grouped(items.filter(e=>matches(e,filter)))+'</div></div>'
}
function allergyBox(){return '<div class="memo allergy"><h3>'+icon('heart')+esc(trip.foodTitle)+'</h3><p lang="es">'+esc(trip.allergy)+'</p>'+btn('allergy','Copia in spagnolo','copy','','textbtn')+'</div>'}
function food(){return '<div class="subpage"><div class="eyebrow">Dalla colazione alla cena</div><h1>A tavola</h1>'+allergyBox()+'<div class="groups">'+grouped(all().filter(e=>e.meal),true)+'</div></div>'}
function contact(p,web,tel){
 const url=safeWeb(web||p.url),phone=tel||p.phone;
 return '<div class="inline">'+link(maps(p),icon('map',17)+'Google Maps','btn sm')+(phone?link('tel:'+phone.replace(/[^\d+]/g,''),icon('phone',16)+esc(phone),'btn sm'):'')+(url?link(url,icon('globe',16)+'Sito','btn sm'):'')+'</div>'
}
function stay(k){
 let p=get(k);
 return '<div class="panel pad"><h3>'+icon('home')+esc(p.name)+'</h3><p>'+esc(p.address)+'<br>'+esc(trip.extra[k])+'</p><div class="inline">'+link(maps(p),icon('pin',16)+'Google Maps','btn sm')+ib('copyplace','Copia indirizzo','copy',k)+btn('stay','Modifica','edit',k,'textbtn')+'</div></div>'
}
function checks(k){
 return '<div class="checklist">'+trip.lists[k].map((t,i)=>'<label><input type="checkbox" data-check="'+k+'-'+i+'" '+(trip.checks[k+'-'+i]?'checked':'')+'><span>'+esc(t)+'</span></label>').join('')+'</div>'
}
function bags(){
 const e=find('locker'),p=get(e.place);
 return '<p>'+status(e.status)+'</p><strong>'+esc(p.name)+'</strong><p>'+esc(p.address)+'</p><p>Deposito previsto alle '+esc(e.at)+', ritiro alle '+esc(find('borsa').at)+'. Conservate la ricevuta e il codice sul telefono. Un armadietto L dalle 09:00 alle 17:00 · 11,90 € già pagati. Il codice serve sia per entrare sia al terminale interno.</p>'+ticketButton('locker')+contact(p)+btn('detail','Dettagli della tappa','edit',e.id,'textbtn')
}
function info(){
 return '<div class="subpage"><div class="eyebrow">Da tenere a portata di mano</div><h1>Info utili</h1><div class="infogrid">'+stay('casaM')+stay('casaS')+'<div class="panel pad"><h3>'+icon('list')+'Prima di partire</h3>'+checks('prima')+'</div><div class="panel pad"><h3>'+icon('bag')+'Spesa del 31</h3>'+checks('spesa')+btn('detail','Apri la tappa','edit','shop','textbtn')+'</div><div class="panel pad"><h3>'+icon('bag')+'Bagagli · 3 gennaio</h3>'+bags()+'</div><div class="panel pad"><h3>'+icon('car')+'Trasferimenti</h3><h4>Málaga · aeroporto e centro</h4><p>C1 per Málaga Centro-Alameda. Per la partenza del 31 la stazione è invece María Zambrano.</p>'+btn('detail','Treno del 31','train','treno','textbtn')+'<h4>Siviglia · aeroporto</h4><p>Prenotate il taxi in anticipo e verificate il punto di raccolta. Per il volo delle 18:45 puntate a essere al terminal alle 16:40.</p>'+link('tel:+34954580000',icon('phone',17)+'Radio Taxi · +34 954 580 000','textbtn')+'<h4>In caso di emergenza</h4>'+link('tel:112',icon('phone',17)+'112 · Emergenze','textbtn')+'</div>'+allergyBox()+'<div class="panel pad"><h3>'+icon('share')+'Gestisci la guida</h3><p>Le modifiche restano in questo browser. Salva una copia prima di cambiare dispositivo o cancellare i dati.</p>'+btn('share','Condivisione e copie','share')+(privateView?'':btn('lock','Blocca la guida','lock','','textbtn'))+'</div></div><div class="memo"><h3>'+icon('info')+'Come leggere la guida</h3><p>Orari locali della Spagna peninsulare, uguali a quelli italiani in queste date. I trasferimenti sono stime. I tempi delle visite libere sono proposte. Tenete con voi i biglietti originali e verificate aperture festive, accessi e orari con ogni struttura. Le modifiche qui aggiornano solo il programma.</p><p>Le illustrazioni sono cartoline originali generate per il viaggio. I percorsi si aprono in Google Maps e richiedono una connessione.</p></div></div>'
}
function render(){
 document.title=['Andalusia','Prenotazioni','A tavola','Info utili'][page]+' · '+trip.names;
 root.innerHTML=header()+'<main class="wrap">'+(backupNote?'<div class="alert" role="status">'+esc(backupNote)+'</div>':'')+(conflict?'<div class="alert">C’è una versione diversa su questo dispositivo. '+btn('resolve','Scegli quale usare','copy','','textbtn')+'</div>':'')+[itinerary,bookings,food,info][page]()+'<footer><span>'+esc(trip.names)+' · Andalusia</span>'+btn('share','Gestisci la guida','share','','textbtn')+'</footer></main>';
}
function changePage(i){page=i;filter='all';render();window.scrollTo(0,0)}
function changeDay(i){
 let scroll=window.scrollY, waspage=page;
 day=i; page=0; render();
 if(waspage)window.scrollTo(0,0);
 else if(scroll>$('.hero').getBoundingClientRect().bottom+scroll-1)window.scrollTo(0,$('.hero').getBoundingClientRect().bottom+scroll)
}
function detail(id){
 let e=find(id);if(!e)return;let p=get(e.place);
 let alt=(e.alts||[]).map(k=>'<div class="alternative"><strong>'+esc(get(k).name)+'</strong><p class="small">'+esc(get(k).address)+'</p>'+contact(get(k))+(e.choose?btn('pick','Usa questo locale','check',k,'textbtn'):'')+'</div>').join('');
 let html='<div class="inline when">'+full(e.i)+' · '+esc(e.at)+status(e.status)+'</div><p>'+esc(e.note)+'</p>'+(e.price?'<div class="price">'+icon('ticket',18)+esc(e.price)+'</div>':'')+'<h4>'+esc(p.name)+'</h4><div class="copyline"><span>'+esc(p.address)+'</span>'+ib('copyplace','Copia indirizzo','copy',e.place)+'</div>'+contact(p,e.web,e.tel);
 if(e.script&&e.status==='retry'){html+='<h4>Per la telefonata</h4><div class="quote small" lang="es">'+esc(e.script)+'</div>'+btn('calltext','Copia in spagnolo','copy',e.id,'textbtn')}
 let prev=trip.days[e.i].events,prevPlace=prev[prev.findIndex(o=>o.id===e.id)-1]?.place;
 let orig=e.from||prevPlace;
 html+=(orig&&orig!==e.place?link(route([orig,e.place],e.mode||'walking'),icon('route',17)+'Da '+esc(get(orig).name),'textbtn direz'):'')+
 link(route([e.place],e.mode||'walking'),icon('route',17)+'Google Maps · dalla mia posizione','textbtn direz')+
 (alt?'<h4>'+(e.choose?'Altre richieste a Triana':'Piano B')+'</h4>'+alt:'')+
 (slotKey(e.id)?btn('slot','Biglietti della tappa','ticket',slotKey(e.id),'btn block'):'')+(e.cafe?btn('cafes','Scegli caffetteria','coffee','','btn block'):'')+
 (e.meal?'<div class="quote small" lang="es">'+esc(trip.allergy)+'</div>':'')+
 (e.list?btn(e.list,e.list==='spesa'?'Lista della spesa':'Info deposito','list','','textbtn'):'')+
 '<div class="actions">'+btn('edit','Modifica','edit',id,'btn '+(['retry','wait','check'].includes(e.status)?'':'primary'))+
 (['retry','wait','check'].includes(e.status)?btn('confirm',e.cafe?'Conferma apertura':'Segna confermato','check',id,'btn primary'):'')+'</div>';
 show(e.title,html)
}
function options(obj,val){
 return Object.entries(obj).map(([v,t])=>'<option value="'+esc(v)+'" '+(v===val?'selected':'')+'>'+esc(t)+'</option>').join('')
}
function field(name,title,v='',kind='text',required=false){
 return '<label>'+esc(title)+(kind==='textarea'?'<textarea name="'+name+'" rows="4" maxlength="1600">'+esc(v)+'</textarea>':'<input type="'+kind+'" name="'+name+'" '+(required?'required ':'')+'maxlength="300" value="'+esc(v)+'">')+'</label>'
}
const select=(name,label,opts,v)=>'<label>'+label+'<select name="'+name+'">'+options(opts,v)+'</select></label>';
function edit(id){
 let e=find(id)||{id:'',at:'12:00',i:day,status:'plan',kind:'pin'},p=get(e.place);editIndex=e.i;
 let meals={'':'Nessun pasto',Colazione:'Colazione',Brunch:'Brunch',Pranzo:'Pranzo',Merenda:'Merenda',Cena:'Cena',Cenone:'Cenone'};
 let shared=['casaM','casaS'].includes(e.place);
 let html='<form id="stopform" data-id="'+esc(e.id)+'"><p class="small muted">'+full(editIndex)+' · Le modifiche riguardano la guida.</p><div class="formrow">'+field('at','Ora',e.at,'time',true)+select('status','Stato',labels,e.status)+'</div>'+field('title','Titolo',e.title,'text',true)+
 select('kind','Tipo di tappa',categories,e.kind)+select('meal','A tavola',meals,e.meal||'')+
 field('name','Luogo o locale',p.name,'text',true)+field('address','Indirizzo con città',p.address,'text',true)+(shared?'<small>Per cambiare casa in tutte le tappe, usa Info. Qui cambi solo questa tappa.</small>':'')+
 field('via','Spostamento o durata',e.via)+field('note','Note',e.note,'textarea')+
 field('price','Prezzo o dettagli del biglietto',e.price)+field('phone','Telefono',e.tel||p.phone,'tel')+field('url','Sito web (https://)',e.web||p.url,'url')+
 '<div class="form-warning" role="alert"></div><div class="actions">'+(e.custom?btn('del','Elimina','x',e.id,'textbtn danger'):btn('close','Annulla','','','textbtn'))+'<button class="btn primary" type="submit">'+icon('check',18)+'Salva tappa</button></div></form>';
 show(id?'Modifica tappa':'Aggiungi tappa',html)
}
function saveStop(f){
 let data=Object.fromEntries(new FormData(f)),evts=trip.days[editIndex].events;
 for(let k in data)data[k]=data[k].trim();
 if(!data.name||!data.address||!data.title||!data.at){$('.form-warning',f).textContent='Compila titolo, orario, luogo e indirizzo.';return}
 if(data.url&&!safeWeb(data.url)){$('.form-warning',f).textContent='Usa un indirizzo che inizia con https://';return}
 let e=evts.find(a=>a.id===f.dataset.id),key='ud'+Date.now();
 if(!e){e={id:key,custom:true,place:key};evts.push(e)}
 let old=get(e.place);
 if(e.status==='retry'&&data.status==='wait'&&e.note===data.note)data.note='Contatto rinnovato per due. Attendete conferma della disponibilità e del prezzo per il cenone.';
 if(['retry','wait','check'].includes(e.status)&&['ok','open'].includes(data.status)&&e.note===data.note)data.note=confirmedNote(e);
 if(old.address!==data.address||old.name!==data.name){
   let orig=e.place;
   e.place='u'+e.id;
   trip.places[e.place]={name:data.name,address:data.address,phone:data.phone,url:data.url,pin:''};
   if(!['casaM','casaS'].includes(orig)){
    for(let r of trip.days[editIndex].routes)r.ids=r.ids.map(k=>k===orig?e.place:k);
   }
 }else{
   old.phone=data.phone;old.url=data.url;
 }
 for(let k of ['at','status','title','note','kind','meal','via','price'])e[k]=data[k];
 e.tel=data.phone;e.web=data.url;
 evts.sort((a,b)=>a.at.localeCompare(b.at));
 changed('Tappa salvata')
}
function shareMenu(){
 let html='<p>Le modifiche si salvano su questo dispositivo. Per condividerle, esportate una copia aggiornata.</p>'+
 btn('daytext','Testo del '+short(day)+' per WhatsApp','share','','btn block primary')+
 '<h4>Copia personale</h4><p class="small">Il backup contiene indirizzi e note in chiaro. Invialo solo in privato. Potrai ricaricarlo con “Importa”.</p><div class="inline">'+btn('backup','Salva backup','down')+btn('import','Importa','up')+'</div><input hidden type="file" id="importfile" accept=".json,application/json">'+
 '<h4>Aggiornamento GitHub Pages</h4><p class="small">Scarica il file protetto e sostituisci solo <b>viaggio.json</b> nel repository. La guida online si aggiornerà alla prossima pubblicazione.</p>'+
 btn('crypt','Esporta viaggio.json','lock','','btn block')+
 '<div class="inline bottomlinks">'+btn('print','Stampa itinerario','print','','textbtn')+(privateView?'':btn('lock','Blocca','lock','','textbtn'))+'</div>';
 show('Condividi e salva',html)
}
function daytext(){
 const str='*'+full(day)+' · '+current().city+'*\n'+current().events.map(e=>{
  let p=get(e.place);return e.at+'  '+e.title+(e.status==='retry'?' (da ricontattare)':e.status==='wait'?' (in attesa)':e.status==='check'?' (da verificare)':e.status==='optional'?' (facoltativo)':'')+(['casaS','casaM'].includes(e.place)?'':'\n'+p.address)
 }).join('\n\n');
 show('Condividi la giornata','<p class="small">Controlla il testo prima di inviarlo. Abbiamo escluso gli indirizzi salvati nelle due schede degli alloggi.</p><textarea class="copybox" id="wt">'+esc(str)+'</textarea><div class="inline">'+btn('copyday','Copia testo','copy')+btn('sendday','WhatsApp','share','','btn primary')+'</div>')
}
function printAll(){
 let doc=document.createElement('section');doc.id='print';
 doc.innerHTML=trip.days.map((d,i)=>'<div class="sheet"><h1>Andalusia · '+full(i)+'</h1><h2>'+esc(d.title)+'</h2><p>'+esc(d.tip)+'</p>'+d.events.map(e=>'<article><b>'+esc(e.at)+' · '+esc(e.title)+' · '+labels[e.status]+'</b><br>'+esc(get(e.place).address)+'<br>'+esc(e.via)+' · '+esc(e.note)+'</article>').join('')+'</div>').join('');
 modal.close();document.body.append(doc);window.print();setTimeout(()=>doc.remove(),2000)
}

const prefix='viaggio-26'+location.pathname+(privateView?'-priv':'-web');
const to64=arr=>{let s=[],u=new Uint8Array(arr);for(let n=0;n<u.length;n+=24576)s.push(btoa(String.fromCharCode(...u.subarray(n,n+24576))));return s.join('')};
const from64=s=>{let b=atob(s),v=new Uint8Array(b.length);for(let n=0;n<v.length;n++)v[n]=b.charCodeAt(n);return v};
const utf=s=>new TextEncoder().encode(s);
async function makeKey(code,salt){
 let raw=await crypto.subtle.importKey('raw',utf(code),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function protect(obj,key,salt){
 let iv=crypto.getRandomValues(new Uint8Array(12));
 return {format:'viaje-1',salt:to64(salt),iv:to64(iv),data:to64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,utf(JSON.stringify(obj))))}
}
async function reveal(data,key){return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(data.iv)},key,from64(data.data))))}
let salt, publicFile;
function readLocal(){
 try{return JSON.parse(localStorage.getItem(prefix))}catch{backupNote='Memoria del browser non disponibile. Esporta una copia dopo le modifiche.';return null}
}
function persist(){
 let snapshot={base:base.rev,trip:JSON.parse(JSON.stringify(trip))};
 let n=++localPending;
 function save(out){
  if(n!==localPending)return;
  try{localStorage.setItem(prefix,JSON.stringify(out))}catch{backupNote='Questa modifica è temporanea. Usa Condividi per salvare un backup.';render()}
 }
 if(privateView)save(snapshot);else protect(snapshot,viewKey,salt).then(save).catch(()=>toast('Salva una copia prima di uscire'))
}
function changed(msg){
 trip.rev=Date.now();persist();
 if(modal.open)modal.close();render();toast(msg||'Salvato su questo dispositivo')
}
function download(file,obj){
 let a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
function validate(obj){
 let str=x=>typeof x==='string'&&x.length<=4000;
 let id=x=>str(x)&&/^[A-Za-z0-9éó_-]+$/.test(x)&&!['constructor','prototype','__proto__'].includes(x);
 if(!obj||!str(obj.dates)||!str(obj.foodTitle)||!str(obj.allergy)||obj.version!==1||!Number.isSafeInteger(obj.rev)||!Array.isArray(obj.days)||obj.days.length!==6||!str(obj.names)||!obj.extra||!obj.checks||!obj.places||!obj.lists||!Array.isArray(obj.lists.spesa)||!Array.isArray(obj.lists.prima))throw Error();
 for(let [k,p] of Object.entries(obj.places))if(!id(k)||!str(p.name)||!str(p.address)||!str(p.phone||'')||!str(p.url||''))throw Error();
 for(let k of ['casaM','casaS','lock'])if(!Object.hasOwn(obj.places,k))throw Error();
 let ids=new Set();
 for(let d of obj.days){
  if(!Array.isArray(d.events)||!Array.isArray(d.routes)||!str(d.title)||!str(d.city)||!str(d.tip))throw Error();
  for(let r of d.routes)if(!Array.isArray(r.ids)||!r.ids.every(str)||!['driving','walking','transit'].includes(r.mode))throw Error();
  for(let e of d.events) {
   if(!id(e.id)||ids.has(e.id)||!Object.hasOwn(obj.places,e.place)||!str(e.title)||!str(e.at)||!str(e.note)||!str(e.kind)||!str(e.status)||!Object.hasOwn(labels,e.status)||!Object.hasOwn(categories,e.kind)||!str(e.tel||'')||!str(e.web||'')||(e.list&&!['spesa','bags'].includes(e.list))||(e.alts&&(!Array.isArray(e.alts)||!e.alts.every(id))))throw Error();
   ids.add(e.id)
  }
 }
 if(!['locker','borsa','treno','shop','pranzoT'].every(x=>ids.has(x)))throw Error();
 if(!obj.cafeChoices||!Object.hasOwn(obj.cafeChoices,'cappuccino')||!ids.has('cap')||!ids.has('espa'))throw Error();
 return obj
}
function start(data,local){
 base=validate(data);trip=JSON.parse(JSON.stringify(base)); conflict=null;
 if(local?.trip){
  try{
   validate(local.trip);
   if(local.base===base.rev)trip=local.trip;
   else if(local.trip.rev!==base.rev)conflict=local.trip;
  }catch{backupNote='Non è stato possibile leggere la vecchia copia locale. È aperta la guida originale.'}
 }
 let today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
 day=Math.max(0,trip.days.findIndex(d=>d.date===today));page=0;render();readTicketList();
}
function lockScreen(){
 if(modal.open)modal.close();
 releaseUrl();documents=[];unlockCode=null;importObj=null;trip=null;base=null;conflict=null;viewKey=null;salt=null;document.title='Andalusia · Guida privata';
 root.innerHTML='<main class="wrap locked">'+hero()+'<form class="panel pad unlock" id="unlock"><h2>Il nostro viaggio</h2><p>Inserisci la chiave privata per leggere la guida su questo dispositivo.</p><label>Chiave di accesso<input type="password" name="password" autocomplete="current-password" required></label><div class="warn" role="alert"></div><button type="submit" class="btn primary block">'+icon('lock',18)+'Apri la guida</button></form></main>'
}
async function unlock(f){
 if(busy)return;busy=true;let b=$('button',f);b.disabled=true;let warn=$('.warn',f);warn.textContent='Apertura in corso…';
 try{
  if(!window.crypto?.subtle){warn.textContent='Apri il sito da un indirizzo HTTPS.';return}
  try{
   let response=await fetch('./viaggio.json',{cache:'no-store'});if(!response.ok)throw Error();publicFile=await response.json()
  }catch{warn.textContent='File viaggio.json non disponibile. Alla prima apertura serve una connessione.';return}
  salt=from64(publicFile.salt);
  let code=f.password.value.trim();viewKey=await makeKey(code,salt);
  let content=await reveal(publicFile,viewKey);unlockCode=await crypto.subtle.importKey('raw',utf(code),'PBKDF2',false,['deriveKey']);
  let orig=readLocal(),local=null;
  if(orig)try{
   local=await reveal(orig,orig.salt===publicFile.salt?viewKey:await makeKey(code,from64(orig.salt)))
  }catch{backupNote='Copia locale non leggibile. È aperta la guida online.'}
  start(content,local)
 }catch{warn.textContent='Chiave errata o file non valido. Riprova.'}
 finally{busy=false;b.disabled=false}
}
let importObj=null,choiceId='';
function confirmedNote(e){
 if(e.cafe&&trip.cafeChoices[e.place]){
  let c=trip.cafeChoices[e.place];
  if(e.note===c.hours+' '+c.desc)return 'Apertura confermata per il 1° gennaio. '+c.desc
 }
 let initial=base.days.flatMap(d=>d.events).find(x=>x.id===e.id);
 if(e.id==='cenone'&&e.note.startsWith('Contatto rinnovato per due.'))return 'Cena per due. Ricordate al personale che vorreste uscire entro le 22:30.';
 if(initial?.note!==e.note||!['wait','retry'].includes(initial.status))return e.note;
 if(e.id==='sal')return 'Pranzo per due. Chiedete il conto entro le 13:10 per raggiungere la Puerta del León.';
 if(e.id==='cenone')return 'Cena per due. Ricordate al personale che vorreste uscire entro le 22:30 per il brindisi in piazza.';
 return e.note
}
function cafes(){
 let e=find('cap');
 let msg='¡Hola! ¿Estará abierta la cafetería el viernes 1 de enero de 2027 sobre las 10:30 para desayunar dos personas que no estamos alojadas en el hotel? ¿Es necesario reservar? ¡Muchas gracias!';
 let options=Object.entries(trip.cafeChoices).map(([id,c])=>{
   const p=get(id),active=e.place===id;
   const confirmed=['ok','open'].includes(active?e.status:c.status);
   const hours=confirmed&&id!=='cappuccino'?'Apertura confermata per il 1° gennaio.':c.hours;
   return '<div class="alternative'+(active?' selected':'')+'"><div class="eyebrow">'+esc(c.type)+'</div><h4>'+esc(p.name)+'</h4><div class="small">'+esc(p.address)+'</div><p>'+esc(c.desc)+'</p><p><strong>'+esc(hours)+'</strong></p><p class="small">'+esc(c.from)+'<br>'+esc(c.to)+'</p>'+contact(p)+(c.mail&&!confirmed?link('mailto:'+c.mail+'?subject='+enc('Desayuno del 1 de enero')+'&body='+enc(msg),icon('mail',17)+'Chiedi conferma per email','textbtn direz'):'')+(active?'<div class="inline activepick">'+icon('check',16)+'Scelta nell’itinerario</div>':btn('chooseCafe','Scegli per colazione','coffee',id,'btn block'))+'</div>'
 }).join('');
 show('Colazione del 1° gennaio','<p>Al momento della scelta si aggiornano il locale e il percorso per Plaza de España. L’orario rimane modificabile.</p>'+options);
}
function chooseCafe(id){
 let c=trip.cafeChoices[id],p=get(id),events=trip.days[3].events;
 if(!c||!p)return;
 let e=events.find(o=>o.id==='cap');
 const prior=trip.cafeChoices[e.place];
 if(prior){prior.status=e.status;prior.note=e.note}
 Object.assign(e,{place:id,title:'Colazione da '+p.name.split(' · ')[0],note:c.note||c.hours+' '+c.desc,via:c.from,status:c.status,tel:'',web:''});
 events.find(o=>o.id==='espa').via=c.to;
 changed('Colazione e percorso aggiornati')
}
const slots=['volo1','pic','alc','treno','cat','seta','pasión','locker','real','fly'];
const extras={gib:'alc',igle:'cat',fila:'cat',tf:'pasión',borsa:'locker',porta:'real',est:'treno',svq:'fly'};
const slotKey=id=>slots.includes(id)?id:extras[id]||'';
let dbAccess=null, documents=[], filesLocal=true, localURL=null;
const counts=k=>documents.filter(d=>d.slot===k).length;
const prepared=$('#included'), knownSlots=prepared?prepared.dataset.slots.split(','):[];
const wanted=s=>knownSlots.filter(k=>k===s).length;
function needed(s){let known=documents.filter(d=>d.id.startsWith('include-')&&(!s||d.slot===s));return Math.max(0,(s?wanted(s):knownSlots.length)-known.length)}
function unlockWallet(slot=''){
 let msg='<p>Nel viaggio sono inclusi i biglietti delle visite e i documenti del deposito. Usa la chiave privata del file <b>Guida-e-chiave.txt</b> per aprirli insieme.</p>';
 let form='<form id="bundle" data-side="inline" data-slot="'+esc(slot)+'">'+msg+
 '<label>Chiave dei biglietti<input name="password" type="password" autocomplete="off" required minlength="16"></label>'+
 (filesLocal?'<label class="save-files"><input type="checkbox" name="remember">Salva una copia sbloccata in questo browser personale</label>':'')+
 '<p class="small">Senza salvare, al prossimo avvio ti chiederemo di nuovo la chiave.</p><div class="warn" role="status"></div><button type="submit" class="btn primary block">'+icon('lock',18)+'Sblocca biglietti</button></form>';
 show('I biglietti del viaggio',form)
}
async function scanData(rec){
 if(rec.codes)return rec.codes;
 if(!rec.marked)return [];
 let key=rec.salt===to64(salt)?viewKey:await crypto.subtle.deriveKey({name:'PBKDF2',salt:from64(rec.salt),iterations:600000,hash:'SHA-256'},unlockCode,{name:'AES-GCM',length:256},false,['decrypt']);
 return (await reveal(rec.marked,key)).codes
}
const firstCode=slot=>documents.find(d=>d.slot===slot&&(d.marked||d.codes?.length));
function fastAccess(slot){
 if(needed(slot))return unlockWallet(slot);
 const rec=firstCode(slot);
 if(rec)return scanView(rec.id,0);
 const voucher=documents.find(d=>d.slot===slot&&slot==='locker'&&d.type.startsWith('image/'));
 if(voucher)return viewFile(voucher.id);
 slotPanel(slot)
}
async function scanView(id,n){
 const rec=documents.find(d=>d.id===id);
 if(!rec)return;
 try{
  let cs=await scanData(rec),img=cs[n],e=find(rec.slot),twice=cs.length>1;
  if(!img||!/^iVBORw0KGgo[A-Za-z0-9+/=]+$/.test(img.body))throw Error();
  let meta='<div class="eyebrow">'+full(e.i)+' · '+esc(e.at)+'</div><h3 class="slotname">'+esc(slotName(e))+'</h3>';
  let pic='<div class="scan"><img src="data:image/png;base64,'+img.body+'" alt="Codice di ingresso '+(n+1)+'"><b>'+esc(img.label)+'</b></div>';
  let switcher=twice?'<div class="switcher">'+cs.map((c,i)=>'<button type="button" class="btn '+(i===n?'primary':'')+'" aria-pressed="'+(i===n)+'"'+attr('scan',id+':'+i)+'>'+esc(c.label)+'</button>').join('')+'</div>':'';
  show('Ingresso'+(twice?' · '+(n+1)+' di '+cs.length:''),meta+pic+switcher+'<p class="small">Codice dalla pagina '+esc(String(img.page))+' del PDF. Tieni pronto il biglietto completo con te.</p>'+btn('viewFile','Biglietto originale','ticket',id,'btn block')+btn('slot','Tutti gli allegati','list',rec.slot,'textbtn'));
 }catch{slotPanel(rec.slot);$('#slotstatus').textContent='Apri il PDF originale per mostrare il codice.'}
}

const ticketButton=(k)=>{let slot=slotKey(k);if(!slot)return '';let label=needed(slot)?'Sblocca biglietti':firstCode(slot)?'Mostra codice':slot==='locker'&&counts(slot)?'Apri voucher':counts(slot)?'Biglietti · '+counts(slot):'Biglietti';return btn('fast',label,'ticket',slot,'textbtn ticketBtn')};
function openTicketDb(){
 if(dbAccess)return dbAccess;
 dbAccess=new Promise((resolve,reject)=>{
  const conn=indexedDB.open('andalusia-in-viaggio:'+prefix,1);
  conn.onupgradeneeded=()=>conn.result.createObjectStore('files',{keyPath:'id'});
  conn.onsuccess=()=>resolve(conn.result);conn.onerror=()=>reject(conn.error);
  conn.onblocked=()=>reject(Error('blocked'))
 });
 return dbAccess
}
async function dbAction(mode,item){
 const db=await openTicketDb();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('files',mode==='all'?'readonly':'readwrite'),os=tx.objectStore('files');
  const op=mode==='all'?os.getAll():mode==='save'?os.put(item):os.delete(item);
  tx.oncomplete=()=>resolve(op.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)
 })
}
function releaseUrl(){if(localURL){URL.revokeObjectURL(localURL);localURL=null}}
async function readTicketList(){
 const active=base;
 try{
  let list=await dbAction('all');
  if(active!==base||!trip)return;
  documents=list;filesLocal=true;
  if(documents.length&&!modal.open)render()
 }catch{filesLocal=false}
}
function tickets(){
 let html=(needed()?'<p>I documenti sono già associati alle visite. Sbloccali con la chiave privata.</p>'+btn('unlockAll','Sblocca biglietti','lock','','btn primary block'):'<p>Apri la tappa per mostrare i codici o consultare gli originali.</p>');
 for(let [i,d] of trip.days.entries()){
  let events=d.events.filter(e=>slots.includes(e.id));
  if(!events.length)continue;
  html+='<h4>'+full(i)+'</h4>'+events.map(e=>'<button class="slot-row"'+attr('slot',e.id)+'><span><b>'+esc(e.at)+'</b> '+esc(slotName(e))+'</span><span class="badge '+(counts(e.id)?'ok':'')+'">'+icon(needed(e.id)?'lock':counts(e.id)?'ticket':'plus',16)+(needed(e.id)?'Sblocca':(counts(e.id)||'File'))+'</span></button>').join('');
 }
 html+=fileNotice()+'<h4>Su un altro telefono</h4><div class="inline">'+btn('readAll','Importa biglietti','up')+(documents.length?btn('packAll','Trasferisci','down'):'')+'</div>';
 show('I nostri biglietti',html)
}
function slotName(e){
 if(e.id==='alc')return 'Alcazaba e Gibralfaro';
 if(e.id==='cat')return 'Cattedrale, Giralda ed El Salvador';
 if(e.id==='volo1')return 'Volo di andata';
 return e.title
}
function fileNotice(){return '<div class="quote small">'+(filesLocal?'I file restano nel browser di questo dispositivo. Le nuove aggiunte restano fuori dai riepiloghi e dal backup. Gli otto originali sono inclusi nella guida in forma cifrata.':'Il browser non consente il salvataggio locale. I file andranno persi chiudendo la pagina.')+' Conservate anche gli originali.</div>'}
function slotPanel(slot){
 let e=find(slot);if(!e)return;
 releaseUrl();
 const list=documents.filter(f=>f.slot===slot).sort((a,b)=>a.type===b.type?0:a.type.startsWith('image/')?-1:1);
 let html='<div class="eyebrow">'+full(e.i)+' · '+esc(e.at)+'</div><h3 class="slotname">'+esc(slotName(e))+'</h3>';
 if(needed(slot))html+=btn('unlockAll','Sblocca biglietti','lock',slot,'btn primary block');else if(firstCode(slot))html+=btn('fast','Mostra codice','ticket',slot,'btn primary block');
 html+='<div id="slotstatus" class="warn" role="status"></div>'+list.map((f,i)=>'<div class="slot-row"><button class="textbtn"'+attr('viewFile',f.id)+'>'+icon('ticket',17)+'Apri '+(f.type==='application/pdf'?'PDF':'immagine')+' '+(f.label?'· '+esc(f.label):i+1)+'</button>'+ib('removeFile','Rimuovi allegato '+(i+1),'x',f.id)+'</div>').join('');
 html+='<label class="btn primary block upload">'+icon('plus',18)+'Aggiungi biglietti<input id="ticketFiles" data-slot="'+esc(slot)+'" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp" multiple></label><p class="small">PDF, JPG, PNG e WebP · fino a 20 MB per file</p>'+fileNotice()+btn('wallet','Tutti i biglietti','ticket','','textbtn');
 show('Biglietti',html);
}
function fileFormat(a){
 if(a[0]===37&&a[1]===80&&a[2]===68&&a[3]===70&&a[4]===45)return 'application/pdf';
 if(a[0]===255&&a[1]===216&&a[2]===255)return 'image/jpeg';
 if(a[0]===137&&a[1]===80&&a[2]===78&&a[3]===71)return 'image/png';
 if(String.fromCharCode(...a.slice(0,4))==='RIFF'&&String.fromCharCode(...a.slice(8,12))==='WEBP')return 'image/webp';
 return ''
}
async function addTickets(input){
 let active=base,slot=input.dataset.slot,skipped=0,allFiles=[...input.files];if(!allFiles.length)return;
 let message=$('#slotstatus');input.disabled=true;message.textContent='Salvataggio in corso…';
 for(let file of allFiles){
  try{
   if(file.size>20971520)throw Error();
   let data=await file.arrayBuffer(),type=fileFormat(new Uint8Array(data));
   if(!type)throw Error();
   if(active!==base)return;
   let key=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
   let record={slot,type,id:key};
   await recordTicket(record,data,file);
  }catch{skipped++}
 }
 if(active!==base)return;
 render();
 if(!modal.open||!input.isConnected)return;
 slotPanel(slot);
 $('#slotstatus').textContent=skipped?'File non salvati · '+skipped+'. Verifica formato, spazio e dimensioni.':'';
}
async function ticketBlob(rec){
 if(rec.blob)return rec.blob;
 let fileKey=rec.salt===to64(salt)?viewKey:await crypto.subtle.deriveKey({name:'PBKDF2',salt:from64(rec.salt),iterations:600000,hash:'SHA-256'},unlockCode,{name:'AES-GCM',length:256},false,['decrypt']);
 return new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:rec.iv},fileKey,rec.bytes)],{type:rec.type})
}
async function recordTicket(record,data,blob,remember=true){
 const active=base;
 if(privateView)record.blob=blob||new Blob([data],{type:record.type});
 else{
  let iv=crypto.getRandomValues(new Uint8Array(12));record.iv=iv;record.salt=to64(salt);
  record.bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},viewKey,data);
  if(record.codes?.length){record.marked=await protect({codes:record.codes},viewKey,salt);delete record.codes}
 }
 if(active!==base)throw Error();
 if(filesLocal&&remember)await dbAction('save',record);
 if(active!==base)throw Error();
 documents.push(record)
}
function transfer(out){
 let copy=out?'Crea un file protetto con tutti gli allegati per l’altro telefono. Scegli una chiave di almeno 16 caratteri e comunicala separatamente. Conserva il file in privato.':'Scegli il file Biglietti-Andalusia.json e inserisci la sua chiave. Ogni biglietto andrà alla sua tappa. Per i singoli PDF usa “Aggiungi biglietti” nella visita.';
 let form='<form id="bundle" data-side="'+(out?'out':'in')+'"><p>'+copy+'</p>'+
 (out?'':'<label>File dei biglietti<input name="pack" type="file" accept=".json,application/json" required></label>')+
 '<label>Chiave dei biglietti<input name="password" type="password" required minlength="16" autocomplete="off"></label>'+
 (out?'<label>Ripeti la chiave<input name="repeat" type="password" required minlength="16" autocomplete="off"></label>':'')+
 '<div class="warn" role="status"></div><button type="submit" class="btn primary block">'+icon(out?'down':'up',18)+(out?'Salva i biglietti':'Importa i biglietti')+'</button></form>'+btn('wallet','Torna ai biglietti','ticket','','textbtn');
 show(out?'Trasferisci i biglietti':'Importa i biglietti',form)
}
async function bundle(f){
 const inline=f.dataset.side==='inline',out=f.dataset.side==='out',pw=f.password.value.trim(),report=$('.warn',f),btn=$('button[type="submit"]',f),active=base;
 if(!window.crypto?.subtle){report.textContent='Apri la guida in un browser con Web Crypto o su HTTPS.';return}
 if(pw.length<16||(out&&pw!==f.repeat.value.trim())){report.textContent='Controlla la chiave. Servono almeno 16 caratteri.';return}
 btn.disabled=true;report.textContent='Operazione in corso…';
 try{
  if(out){
   let total=documents.reduce((s,d)=>s+(d.blob?.size||d.bytes?.byteLength||0),0);
   if(total>32*1024*1024){report.textContent='Per il trasferimento il limite complessivo è 32 MB. Trasferisci i singoli originali.';return}
   let ls=[];
   for(let rec of documents){
    const data=await (await ticketBlob(rec)).arrayBuffer();
    ls.push({id:rec.id,slot:rec.slot,label:rec.label||'',body:to64(data),codes:await scanData(rec)})
   }
   let s=crypto.getRandomValues(new Uint8Array(16)),key=await makeKey(pw,s);
   const payload=await protect({format:'andalusia-tickets-1',files:ls},key,s);
   if(base!==active||!f.isConnected)return;
   download('Biglietti-Andalusia.json',payload);tickets();toast('File protetto preparato')
  }else{
   let file=inline?{size:0,text:()=>prepared.textContent}:f.pack.files[0];if(!file||file.size>64*1024*1024){report.textContent='Controlla il file. È richiesto il JSON dei biglietti, massimo 64 MB.';return}
   let obj=JSON.parse(await file.text());
   if(obj.format!=='viaje-1')throw Error();
   let data=await reveal(obj,await makeKey(pw,from64(obj.salt)));
   if(data.format!=='andalusia-tickets-1'||!Array.isArray(data.files)||data.files.length>250)throw Error();
   let n=0,skipped=0;
   for(let item of data.files){
    if(active!==base||!f.isConnected)return;
    try{
     if(!slots.includes(item.slot)||typeof item.id!=='string'||!/^[a-zA-Z0-9_-]{1,90}$/.test(item.id)||typeof item.body!=='string')throw Error();
     if(documents.some(d=>d.id===item.id))continue;
     let arr=from64(item.body),type=fileFormat(arr);
     if(!type||arr.byteLength>20971520)throw Error();
     let codes=Array.isArray(item.codes)?item.codes.filter(c=>c&&typeof c.label==='string'&&Number.isInteger(c.page)&&typeof c.body==='string'&&c.body.length<=750000&&/^iVBORw0KGgo[A-Za-z0-9+/=]+$/.test(c.body)).slice(0,4):[];
     await recordTicket({id:item.id,slot:item.slot,label:typeof item.label==='string'?item.label.slice(0,40):'',type,codes},arr,null,!inline||!!f.remember?.checked);
     n++
    }catch{skipped++}
   }
   if(active!==base)return;
   render();
   if(inline&&f.dataset.slot&&!skipped){fastAccess(f.dataset.slot);return}
   tickets();
   let message=(inline?'Documenti sbloccati · ':'Nuovi allegati · ')+n+(skipped?' · Non salvati '+skipped:'');
   $('.mbody',modal).insertAdjacentHTML('afterbegin','<div class="quote" role="status">'+message+'</div>')
  }
 }catch{report.textContent=out?'Verifica lo spazio disponibile e riprova.':inline?'Controlla la chiave nel file Guida-e-chiave.txt e riprova.':'File o chiave non validi. Usa il JSON dei biglietti e la sua chiave.'}
 finally{btn.disabled=false}
}

async function viewFile(id){
 let rec=documents.find(d=>d.id===id);if(!rec)return;
 try{
  let content=await ticketBlob(rec);
  releaseUrl();localURL=URL.createObjectURL(content);
  let name='biglietto-'+rec.slot+'.'+rec.type.split('/')[1];
  show(rec.slot==='locker'?'BeLockal Catedral':'Il tuo biglietto','<p>'+esc(slotName(find(rec.slot)))+'</p>'+(rec.type==='application/pdf'?link(localURL,icon('ticket',17)+'Apri il PDF originale','btn primary block'):'<img class="ticketimage" src="'+localURL+'" alt="Biglietto originale">'+link(localURL,'Apri a schermo intero','btn block'))+'<a class="btn block" download="'+esc(name)+'" href="'+localURL+'">Scarica sul dispositivo</a>'+(rec.marked||rec.codes?.length?btn('fast','Mostra codice','ticket',rec.slot,'textbtn'):'')+btn('slot','Allegati della tappa','ticket',rec.slot,'textbtn'));
 }catch{show('File non disponibile','<p>Ricarica il documento originale. Il browser o la chiave della guida potrebbero essere cambiati.</p>'+btn('slot','Biglietti della tappa','ticket',rec.slot))}
}
async function removeTicket(id){
 let rec=documents.find(d=>d.id===id);if(!rec)return;
 if(filesLocal)try{await dbAction('delete',id)}catch{show('Errore','<p>Non è stato possibile rimuovere il file.</p>');return}
 documents=documents.filter(d=>d.id!==id);render();slotPanel(rec.slot)
}


function actions(action,k){
 let e;
 switch(action){
 case 'close':modal.close();releaseUrl();break;
 case 'cafes':cafes();break;
 case 'chooseCafe':chooseCafe(k);break;
 case 'wallet':tickets();break;
 case 'fast':fastAccess(k);break;
 case 'scan':{const [who,n]=k.split(':');scanView(who,Number(n));break}
 case 'unlockAll':unlockWallet(k);break;
 case 'packAll':transfer(true);break;
 case 'readAll':transfer(false);break;
 case 'slot':slotPanel(k);break;
 case 'viewFile':viewFile(k);break;
 case 'removeFile':show('Rimuovere l’allegato?','<p>La copia salvata nella guida su questo dispositivo verrà eliminata. Il file originale resta dove lo hai scaricato.</p>'+btn('rmOK','Rimuovi dalla guida','x',k,'btn danger')+btn('slot','Annulla','ticket',documents.find(d=>d.id===k).slot));break;
 case 'rmOK':removeTicket(k);break;
 case 'page':changePage(+k);break;
 case 'home':day=0;changePage(0);break;
 case 'day':changeDay(+k);break;
 case 'routes':show('Come spostarsi',routeBox()+'<div class="memo"><h3>Da ricordare</h3><p>'+esc(tip())+'</p></div>');break;
 case 'filter':filter=k;render();break;
 case 'edit':edit(k);break;
 case 'add':edit('');break;
 case 'detail':choiceId=k;detail(k);break;
 case 'stay':show('Modifica alloggio','<form id="stayform" data-id="'+k+'">'+field('address','Indirizzo con città',get(k).address,'text',true)+field('extra','Piano, interno o appunti privati',trip.extra[k])+'<p class="small">In Maps viene inviato solo il primo campo.</p><button class="btn primary" type="submit">Salva indirizzo</button></form>');break;
 case 'del':show('Eliminare la tappa?',btn('remove','Elimina questa tappa','x',k,'btn danger'));break;
 case 'remove':trip.days[editIndex].events=trip.days[editIndex].events.filter(x=>x.id!==k||!x.custom);changed('Tappa eliminata');break;
 case 'pick':{
   e=trip.days[find(choiceId).i].events.find(x=>x.id===choiceId);
   e.alts=e.alts.filter(x=>x!==k).concat(e.place);e.place=k;e.title='Pranzo da '+get(k).name; e.tel='';e.web=''; if(e.status==='ok')e.status='check';
   changed('Locale selezionato');detail(choiceId);break
 }
 case 'confirm':e=trip.days[find(k).i].events.find(x=>x.id===k);e.note=confirmedNote(e);e.status=e.cafe?'open':'ok';if(e.choose)e.title='Pranzo da '+get(e.place).name;changed('Conferma registrata nella guida');break;
 case 'copyplace':copy(get(k).address);break;
;
 case 'calltext':copy(find(k).script+' '+trip.allergy);break;
 case 'allergy':copy(trip.allergy);break;
 case 'bags':show('Deposito bagagli',bags());break;
 case 'spesa':show('Spesa per due',checks('spesa'));break;
 case 'share':shareMenu();break;
 case 'daytext':daytext();break;
 case 'sendday':window.open('https://wa.me/?text='+enc($('#wt').value),'_blank','noopener,noreferrer');break;
 case 'copyday':copy($('#wt').value);break;
 case 'backup':download('Andalusia-privato.json',trip);break;
 case 'import':$('#importfile').click();break;
 case 'replace':if(importObj){trip=importObj;importObj=null;conflict=null;changed('Backup importato')}break;
 case 'resolve':show('Quale guida vuoi tenere?','<p>La versione pubblicata è cambiata. Puoi salvare un backup delle modifiche locali prima di scegliere. Le due copie non si uniscono automaticamente.</p>'+btn('saveold','Scarica backup locale','down','','btn block')+btn('useweb','Usa la guida online','globe','','btn block primary')+btn('uselocal','Tieni le mie modifiche','edit','','btn block'));break;
 case 'saveold':download('Andalusia-locale.json',conflict);break;
 case 'useweb':conflict=null;persist();modal.close();render();break;
 case 'uselocal':trip=conflict;conflict=null;changed('Versione locale ripristinata');break;
 case 'crypt':
  if(privateView){
   show('Esporta per GitHub','<form id="encrypt"><p>Inserisci la stessa chiave che trovi nella guida GitHub. Se ne scegli una nuova, condividila in privato con chi usa la guida.</p><label>Chiave di accesso<input name="password" minlength="16" type="password" required autocomplete="off"></label><label>Ripeti la chiave<input name="repeat" minlength="16" type="password" required autocomplete="off"></label><div class="warn" role="alert"></div><button type="submit" class="btn primary">Scarica viaggio.json</button></form>')
  }else{protect(trip,viewKey,salt).then(out=>download('viaggio.json',out)).catch(()=>toast('Esportazione non riuscita'))}break;
 case 'lock':lockScreen();break;
 case 'print':printAll();break
 }
}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('[data-action]');
 if(b){if(conflict&&!modal.open&&!['resolve','home','page','day','share'].includes(b.dataset.action))actions('resolve','');else actions(b.dataset.action,b.dataset.id)}
 if(ev.target===modal){let r=modal.getBoundingClientRect();if(ev.clientX<r.left||ev.clientY<r.top||ev.clientX>r.right||ev.clientY>r.bottom)modal.close()}
});
document.addEventListener('submit',async ev=>{
 ev.preventDefault();let f=ev.target;
 if(f.id==='unlock'){await unlock(f)}
 if(f.id==='bundle'){await bundle(f);return}
 if(f.id==='stopform')saveStop(f);
 if(f.id==='stayform'){
  let k=f.dataset.id,obj=Object.fromEntries(new FormData(f));get(k).address=obj.address.trim();get(k).pin='';trip.extra[k]=obj.extra;changed('Alloggio aggiornato')
 }
 if(f.id==='encrypt'){
  let pw=f.password.value.trim(),out=$('.warn',f);
  if(pw.length<16||pw!==f.repeat.value.trim()){out.textContent='Inserisci due volte la stessa chiave, almeno 16 caratteri.';return}
  try{let s=crypto.getRandomValues(new Uint8Array(16)),key=await makeKey(pw,s);download('viaggio.json',await protect(trip,key,s));modal.close()}
  catch{out.textContent='La protezione richiede Web Crypto. Apri la guida su HTTPS o in un browser compatibile.'}
 }
});
document.addEventListener('change',async ev=>{
 let i=ev.target;
 if(i.id==='ticketFiles'){await addTickets(i);return}
 if(i.dataset.check&&conflict){i.checked=!i.checked;actions('resolve','');return}
 if(i.dataset.check){trip.checks[i.dataset.check]=i.checked;trip.rev=Date.now();persist();if(modal.open)render()}
 if(i.id==='importfile'&&i.files[0]){
  try{
   if(i.files[0].size>2000000)throw Error();
   importObj=validate(JSON.parse(await i.files[0].text()));
   show('Importare il backup?','<p>Sostituirà le modifiche di questo dispositivo con il file selezionato. Salva prima una copia se ti serve ancora.</p>'+btn('backup','Salva copia attuale','down','','btn block')+btn('replace','Importa la guida','up','','btn block primary'))
  }catch{show('File non valido','<p>Scegli il file JSON del backup personale. Il file protetto viaggio.json è destinato a GitHub.</p>')}
 }
});
modal.addEventListener('close',()=>{if(!modal.open){releaseUrl();modal.replaceChildren()}});
if(privateView){start(JSON.parse(seed.textContent),readLocal())}
else{
 lockScreen();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>toast('Modalità offline non disponibile su questo browser'))
}
})();
