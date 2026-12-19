'use strict';
const $ = (sel, base = document) => base.querySelector(sel);
const $$ = (sel, base = document) => [...base.querySelectorAll(sel)];
const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const fmt = n => n.toLocaleString('en-US');
const glyph = e => e.symbol;
const raw = e => e.system === 'Custom' ? e.symbol : e.symbol.replaceAll('◌','');
const hasSource=(e,s)=>e.system===s||(s==='PHOIBLE'&&!!e.inventoryCount)||
  (s==='CLTS'&&!!e.catalog)||(s==='Unicode'&&!!e.character);
const codepoints = e => [...raw(e)].map(s => 'U+'+s.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ');
const icons = {
  compass:'<circle cx="12" cy="12" r="9.4"/><path d="m16.1 7.9-2.5 5.7-5.7 2.5 2.5-5.7z"/>',
  bookmark:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4z"/>',
  folder:'<path d="M2.5 7V5.5a2 2 0 0 1 2-2h5l2.5 3h7.5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z"/><path d="M3 10h18"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-3.5v.1"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', x:'<path d="m6 6 12 12M6 18 18 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  list:'<path d="M8.5 6H21M8.5 12H21M8.5 18H21M3 6h.5M3 12h.5M3 18h.5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  table:'<rect x="2.5" y="3.5" width="19" height="17" rx="2"/><path d="M3 9h18M3 15h18M9 9v11m6-11v11"/>',
  down:'<path d="m6 9 6 6 6-6"/>', right:'<path d="m9 6 6 6-6 6"/>',
  back:'<path d="M21 12H3m7-7-7 7 7 7"/>', arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  filters:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
  sort:'<path d="M8 4v16m-4-4 4 4 4-4m4-12v16m-4-12 4-4 4 4"/>',
  copy:'<rect x="8.5" y="8.5" width="12" height="12.5" rx="2"/><path d="M5 15.5h-.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v.5"/>',
  play:'<path d="M3 9h3.5l5-4v14l-5-4H3zM15 8.5a5.2 5.2 0 0 1 0 7M18 5a10 10 0 0 1 0 14"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  edit:'<path d="M3 21l1-5L17 3l4 4-13 13zM14 6l4 4"/>',
  shuffle:'<path d="M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/>',
  audio:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>',
  link:'<path d="M9 15l6-6m-4-2 2-2a4.3 4.3 0 0 1 6 6l-2 2m-4 4-2 2a4.3 4.3 0 0 1-6-6l2-2"/>'
};
function icon(key,size=19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
}
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon,i.dataset.icon==='info'?21:18));
const action = (key,ico,title,id='',cls='') => `<button type="button" class="icon ${cls}" data-do="${key}" data-id="${esc(id)}" aria-label="${esc(title)}" title="${esc(title)}">${icon(ico)}</button>`;
const button = (key,ico,title,cls='',id='') => `<button type="button" class="btn ${cls}" data-do="${key}" data-id="${esc(id)}">${ico?icon(ico,17):''}${esc(title)}</button>`;
const types = { Consonant:'Consonants', Vowel:'Vowels', Diacritic:'Diacritics', Suprasegmental:'Suprasegmentals', Tone:'Tones', Notation:'Notation' };
const features = { place:'Place', manner:'Manner', voice:'Voicing', height:'Height', backness:'Backness', rounding:'Rounding' };
const systems = ['IPA','extIPA','PHOIBLE','CLTS','Historical','Specialist','VoQS','Unicode',
  'X-SAMPA','UPA','NAPA','GLD','ASJP','Practice','Custom'];
const siteName=$('.brand').textContent.trim();
// Keep the original source ID for existing filter links, imports and saved sounds.
const sourceLabel=system=>system==='Custom'?siteName:system;
const main=$('#main'), panel=$('#panel');
let toastTimeout;
function toast(message){
  const el=$('.toast');
  if(panel.open) panel.append(el); else document.body.append(el);
  el.textContent=message;
  el.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>el.classList.remove('show'),2800);
}
function close(){
  if($('.toast',panel))document.body.append($('.toast',panel));
  panel.close();
}
panel.addEventListener('cancel',e=>{e.preventDefault(); close();});
panel.addEventListener('click',e=>{
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) close();
});
function dialog(title,html,cls=''){
  if(panel.open)close();
  panel.className=cls;
  panel.innerHTML=`<div class="modalhead"><h2 id="panel-title">${esc(title)}</h2>${action('close','x','Close')}</div>${html}`;
  panel.showModal();
  panel.scrollTop=0;
}
// Retain libraries saved under the original site name.
const storageKey='phonetic-atlas.v1';
const backup=()=>({version:1,custom:custom.map(cleanEntry),saved:[...saved]});
let saved=new Set(), custom=[];
function cleanEntry(o) {
  if(!o || typeof o!=='object' || !/^my-[a-f0-9-]{8,48}$/.test(o.id) || !Object.hasOwn(types,o.type)) throw Error();
  const e={id:String(o.id),type:String(o.type),system:'Custom'};
  for(const key of ['symbol','name','description',...Object.keys(features)]) {
    if(o[key])e[key]=String(o[key]).trim().slice(0,key==='symbol'?32:key==='description'?1500:key==='name'?240:120);
  }
  for(const key of ['steps','examples'])e[key]=Array.isArray(o[key])?o[key].slice(0,24).map(s=>String(s).slice(0,1200)).filter(Boolean):[];
  if(!e.name || !e.symbol || !e.steps.length)throw Error();
  return e;
}
try{
  const s=JSON.parse(localStorage.getItem(storageKey));
  if(s){custom=s.custom.map(cleanEntry);saved=new Set(s.saved);}
}catch{toast('Local library unavailable. Use export to keep a copy.');}
function persist(){
  try{localStorage.setItem(storageKey,JSON.stringify(backup()));return true;}
  catch {toast('Could not save on this device. Export your library to keep it.');return false;}
}
const {library,originalIds}=buildLibrary();
// Compare the code points shown on each entry's Unicode line. The dotted
// circle used to display combining marks is not part of the transcription.
const alphabetic=new Intl.Collator('en');
// IPA stress and length marks are modifier letters. Put them after base letters.
const startsWithLetter=e=>/^[\p{Lu}\p{Ll}\p{Lt}\p{Lo}]/u.test(e.symbol);
function unicodeOrder(a,b){
  const left=a.points, right=b.points;
  for(let i=0;i<Math.min(left.length,right.length);i++){
    if(left[i]!==right[i])return left[i]-right[i];
  }
  return left.length-right.length || alphabetic.compare(a.name,b.name);
}
const byId=new Map();
const fields={type:'Category',system:'Source',kind:'Form',...features};
const filterValues={type:Object.keys(types),system:systems};
for(const k of ['kind',...Object.keys(features)])filterValues[k]=[...new Set(library.map(e=>e[k]).filter(Boolean))].sort();
const transcriptions = new Map(Object.entries(window.AUDIO).map(([s,path])=>[norm(s),path]));
const audioChoices={'1':'With audio',recording:'Recordings only',ai:'AI samples only',none:'Without audio'};
function indexEntry(e){
  e.key=norm(e.symbol);
  e.points=Array.from(raw(e),c=>c.codePointAt(0));
  if(originalIds.has(e.id) && ['Consonant','Vowel'].includes(e.type)){
    const recording=!e.symbol.includes('|') && transcriptions.get(e.key);
    e.audioKind=recording?'recording':'ai';
    e.audio=recording||`assets/ai/${e.id}.mp3`;
  }
  e.lower=e.name.toLowerCase();
  const keywords=[e.lower,e.kind,e.type,types[e.type],e.system,sourceLabel(e.system),...Object.keys(features).map(k=>e[k]),...(e.aliases||[]),...(e.examples||[]),codepoints(e),e.inventoryCount?'PHOIBLE':''].join(' ').toLowerCase().split(/[^\p{L}\p{M}\d+]+/u);
  e.words=new Set(keywords);
  e.aliasSet=new Set((e.aliases||[]).map(x=>x.toLowerCase()));
  byId.set(e.id,e);
}
library.forEach(indexEntry);
custom.forEach(indexEntry);
let state, results=[], displayed=0, observer;
const batches=60;
const defaults=()=>({tab:'home',view:'list',q:'',sort:'default',filters:{}});
function readState(){
  const [path,params]=location.hash.slice(2).split('?');
  const s=defaults(), p=new URLSearchParams(params);
  if(['saved','mine'].includes(path))s.tab=path;
  if(['categories','chart'].includes(p.get('view')))s.view=p.get('view');
  if(Object.hasOwn(sortOptions,p.get('sort')))s.sort=p.get('sort');
  s.q=p.get('q')||'';
  for(const k of Object.keys(fields))if(filterValues[k].includes(p.get(k)))s.filters[k]=p.get(k);
  if(Object.hasOwn(audioChoices,p.get('audio')))s.filters.audio=p.get('audio');
  return s;
}
function url(s){
  const p=new URLSearchParams();
  if(s.view!=='list')p.set('view',s.view);
  if(s.q)p.set('q',s.q);
  if(s.sort!=='default')p.set('sort',s.sort);
  for(const k in s.filters)p.set(k,s.filters[k]);
  return '#/'+(s.tab==='home'?'':s.tab)+(p.size?'?'+p:'');
}
function sync(){history.replaceState({},'',url(state));}
function updateNav(){
  for(const a of $$('nav a')){
    if(a.dataset.tab===state.tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
}
const viewOptions={list:['list','List'],categories:['grid','Categories'],chart:['table','IPA chart']};
const sortOptions={default:'Best match',unicode:'Unicode order',symbol:'Symbol A–Z',name:'Name A–Z',reverse:'Name Z–A',common:'Most inventories'};
function activeSort(){
  return state.sort==='default'&&!state.q.trim()?'unicode':state.sort;
}
const pageTitle={home:'Sound library',saved:'Saved sounds',mine:'My sounds'};
function home(){
  document.title=pageTitle[state.tab]+' · '+siteName;
  const intro={
    home:`${fmt(library.length+custom.length)} entries · IPA, extIPA, PHOIBLE, CLTS and more${custom.length?' · My sounds':''}`,
    saved:'Your bookmarked sounds and symbols, saved in this browser.',
    mine:'Your custom sounds live in this browser. Export a copy to take them with you.'
  }[state.tab];
  main.innerHTML=`<section class="hero"><div class="wrap">

    <div class="intro"><div><h1>${pageTitle[state.tab]}</h1><p>${intro}</p></div>
    <div class="search">${icon('search',22)}
    <input id="query" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Search by symbol, name, or feature…" aria-label="Search sounds" value="${esc(state.q)}">
    <kbd title="Focus search">/</kbd>${action('clear','x','Clear search')}</div></div>
  </div></section>
  <section class="wrap browser" aria-label="Sound browser">
    <div class="toolbar"><div class="views" role="group" aria-label="View">
    ${Object.entries(viewOptions).map(([key,[ico,label]])=>`<button type="button" data-view="${key}">${label}</button>`).join('')}</div>
    <div class="tools">
      ${action('random','shuffle','Open a random result')}
      <div class="sort"><span></span>${icon('down',15)}<select id="sort" aria-label="Sort sounds">${Object.entries(sortOptions).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div>
      ${button('filters','filters','Filters')}
    </div></div>
    <div id="active"></div>
    ${state.tab==='mine'?`<div class="manage">${button('download','download','Export library')}${button('upload','upload','Import library')}</div>`:''}
    <div id="results"></div>
  </section>`;
  $('#query').addEventListener('input',ev=>{state.q=ev.target.value; sync(); refresh();});
  $('#sort').addEventListener('change',ev=>{state.sort=ev.target.value;sync();refresh();});
  refresh();
}
function findResults(){
  const query=state.q.trim();
  const unwrap=s=>s.replace(/^\[(.+)\]$|^\/(.+)\/$/u,(_,a,b)=>a||b);
  const q=/(?:→|->)/u.test(query)&&query.length>2
    ? query.replace(/^(?:di|tri)phthong:?\s+/i,'').split(/\s*(?:→|->)\s*/u).map(unwrap).join('')
    : unwrap(query);
  const sym=norm(q);
  const word=q.toLowerCase();
  const code=/^u\+[0-9a-f]{4,6}$/i.test(q)?parseInt(q.slice(2),16):null;
  const pieces=word.split(/[^\p{L}\p{M}\d+]+/u).filter(Boolean);
  const source=systems.find(s=>s.toLowerCase()===word||sourceLabel(s).toLowerCase()===word);
  const form=filterValues.kind.find(k=>k.toLowerCase()===word&&k!=='Tone');
  const category=Object.keys(types).find(k=>k.toLowerCase()===word||types[k].toLowerCase()===word);
  const exactFeature=Object.keys(features).find(k=>filterValues[k].some(v=>v.toLowerCase()===word));
  const symbolQuery=Array.from(q).length===1||q.includes('◌');
  const scores=new Map();
  let all=state.tab==='mine'?[...custom]:[...custom,...library];
  if(state.view==='chart')all=all.filter(e=>e.system==='Custom'||(originalIds.has(e.id)&&e.system!=='PHOIBLE'));
  const f=Object.entries(state.filters);
  const rank=e=>{
    if(code!==null&&e.points.length===1&&e.points[0]===code)return originalIds.has(e.id)?0:1;
    if(e.symbol===q)return originalIds.has(e.id)||e.system==='Custom'?0:e.type==='Notation'?0.4:0.2;
    if(!symbolQuery&&e.system==='IPA'&&word==='ng'&&e.symbol==='ŋ')return 0.5;
    if(sym&&e.key===sym)return 1;
    if(e.lower===word)return e.system==='IPA'?1.5:e.system==='extIPA'?1.6:e.type==='Notation'?2.5:2;
    if(sym&&e.key.includes('|')&&e.key.split('|').includes(sym))return 2;
    if(form)return e.kind===form?3:-1;
    if(source)return hasSource(e,source)?3:-1;
    if(category)return e.type===category?3:-1;
    if(exactFeature&&e[exactFeature])return e[exactFeature].toLowerCase()===word?3:-1;
    if(e.aliasSet.has(word)&&!symbolQuery)return 3;
    if(sym&&e.key.startsWith(sym))return 4;
    if(sym&&e.key.includes(sym))return 5;
    if(symbolQuery)return -1;
    if(exactFeature&&['rounding','height','backness'].includes(exactFeature))return -1;
    if(!pieces.length)return -1;
    if(pieces.every(t=>e.words.has(t)))return 7;
    if(!exactFeature&&word.length>=3&&e.lower.split(/[- ]/).some(t=>t.startsWith(word)))return 8;
    return -1;
  };
  const list=all.filter(e=>{
    if(state.tab==='saved'&&!saved.has(e.id))return false;
    if(f.some(([k,v])=>{
      if(k==='audio')return v==='none'?!!e.audio:v==='1'?!e.audio:e.audioKind!==v;
      return k==='system'?!hasSource(e,v):e[k]!==v;
    }))return false;
    if(!q)return true;
    const score=rank(e);
    scores.set(e,score);
    return score>=0;
  });
  if(state.view==='chart')return list;
  const sort=activeSort();
  list.sort((a,b)=>{
    let delta=0;
    if(sort==='default')delta=scores.get(a)-scores.get(b);
    if(sort==='name'||sort==='reverse')delta=alphabetic.compare(a.name,b.name)*(sort==='name'?1:-1);
    if(sort==='symbol'){
      const lettersFirst=Number(startsWithLetter(b))-Number(startsWithLetter(a));
      delta=lettersFirst||alphabetic.compare(a.symbol,b.symbol);
    }
    if(sort==='common')delta=(b.inventoryCount||0)-(a.inventoryCount||0);
    return delta||unicodeOrder(a,b);
  });
  return list;
}
function refresh(){
  observer?.disconnect();
  results=findResults();
  displayed=0;
  $('.search kbd').hidden=!!state.q;
  $('.search button').hidden=!state.q;
  for(const b of $$('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===state.view));
  $('#sort option[value="default"]').hidden=!state.q.trim();
  $('#sort').value=activeSort();
  $('.sort span').textContent=sortOptions[activeSort()];
  $('.sort').hidden=state.view==='chart';
  const pairs=Object.entries(state.filters);
  $('[data-do="filters"]').classList.toggle('applied',pairs.length>0);
  $('[data-do="random"]').disabled=!results.length;
  $('#active').innerHTML=pairs.length?`<div class="chips">${pairs.map(([key,v])=>`<button data-remove="${key}">${key==='audio'?audioChoices[v]:esc(key==='system'?sourceLabel(v):v)}${icon('x',15)}</button>`).join('')}<button data-do="reset">Clear filters</button></div>`:'';
  const el=$('#results');
  if(!results.length){
    let title='No matching sounds', note='Try another symbol, spelling, or filter.',cta=button('resetAll','','Reset search');
    if(state.view==='chart'){
      note='The chart shows IPA, extIPA, and custom entries. Switch to the list for all language inventories.';
      cta=button('toList','list','Show list');
    } else if(!state.q&&!pairs.length&&state.tab==='saved'){
      title='No saved sounds yet'; note='Use the bookmark next to a sound to keep it here.';cta='<a class="btn primary" href="#/">Explore sounds</a>';
    } else if(!state.q&&!pairs.length&&state.tab==='mine'){
      title='Create your first sound';note='Choose a symbol, describe it, and add your own pronunciation guide.';cta=button('new','plus','Create sound','primary');
    }
    el.innerHTML=`<div class="empty">${icon(state.tab==='saved'?'bookmark':state.tab==='mine'?'folder':'search',34)}<h2>${title}</h2><p>${note}</p>${cta}</div>`;
    return;
  }
  const summary=`<div class="matches" role="status">${fmt(results.length)} ${state.view==='chart'?'chart entries':results.length===1?'result':'results'}${state.q?' for “'+esc(state.q)+'”':''}</div>`;
  if(state.view==='chart'){
    el.innerHTML=summary+charts(results);
  }else if(state.view==='categories'){
    el.innerHTML=summary+`<div class="category-grid">${Object.entries(types).sort((a,b)=>alphabetic.compare(a[1],b[1])).map(([type,label])=>{
      const group=results.filter(e=>e.type===type);
      if(!group.length)return '';
      const marks=group.slice(0,5).map(e=>symbol(e,'mini')).join('');
      const breakdown=systems.filter(s=>!state.filters.system||state.filters.system===s).map(s=>[s,group.filter(e=>hasSource(e,s)).length]).filter(x=>x[1]);
      return `<article class="category ${type}"><div class="cat-heading"><h2><button data-group="${type}">${label}</button></h2><span>${fmt(group.length)}</span></div>
        <div class="samples">${marks}</div><div class="breakdown">${breakdown.map(([s,n])=>`<button data-group="${type}" data-source="${s}">${esc(sourceLabel(s))} <b>${fmt(n)}</b></button>`).join('')}</div>
        <button class="browse" aria-label="Browse ${label.toLowerCase()}" data-group="${type}">${icon('arrow',20)}</button></article>`;
    }).join('')}</div><p class="note">Some transcriptions appear in more than one source. Each counts once in its category.</p>`;
  }else{
    el.innerHTML=(state.q||pairs.length||state.tab!=='home'?summary:'')+`
      <div class="sound-list" role="table" aria-label="All sounds and symbols">
      <div class="row labels" role="row"><span role="columnheader">Symbol</span><span role="columnheader">Name</span><span role="columnheader">Category</span><span role="columnheader">Source</span><span role="columnheader" class="sr">Actions</span></div>
      <div id="rows" role="rowgroup"></div></div>
      <div id="more"><span></span>${button('more','','Show more')}</div>`;
    loadRows();
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(items=>{if(items[0].isIntersecting && $('#more'))loadRows();},{rootMargin:'700px'});
      observer.observe($('#more'));
    }
  }
}
function loadRows(){
  const chunk=results.slice(displayed,displayed+batches);
  if(!chunk.length)return;
  $('#rows').insertAdjacentHTML('beforeend',chunk.map(row).join(''));
  displayed+=chunk.length;
  $('#more span').textContent=fmt(displayed)+' of '+fmt(results.length);
  $('#more button').hidden=displayed>=results.length;
}
const href=e=>'#/sound/'+e.id;
function symbol(e,cls=''){
  const s=glyph(e);
  const width=[...s.replace(/\p{M}/gu,'')].length;
  return `<a class="sym ${cls} ${e.system} ${width>=5?'long':width>=3?'medium':''}" href="${href(e)}" title="${esc(e.name)}" aria-label="${esc(e.name)}">${renderIPA(s)}</a>`;
}
function badge(e){return `<span class="badge">${e.type}</span>`;}
function playBtn(e,large=false){
  if(!e.audio)return '';
  const playing=currentAudio?.id===e.id;
  const label=playing?'Pause':'Play';
  const ai=e.audioKind==='ai';
  const title=label+(ai?' AI approximation':' recording');
  const caption=large?(playing?'Pause':'Listen'):ai?'<span class="ai-label">AI</span>':'';
  return `<button class="listen ${large?'large':''} ${playing?'playing':''}" data-do="play" data-id="${e.id}" title="${title}" aria-label="${title} of ${esc(glyph(e))}">${icon(playing?'pause':'play',large?19:20)}${caption}</button>`;
}
function audioPanel(e){
  if(!e.audio)return '';
  if(e.audioKind==='recording'){
    return `<div class="audio-line">${playBtn(e,true)}<a target="_blank" rel="noopener noreferrer" href="${credit(e)}">Recording credits ↗</a></div>`;
  }
  const symbol=e.symbol.split('|')[0];
  let context='';
  if(e.type==='Consonant'){
    context=symbol.includes('̚')?'Listen for the closure after [a]. ':'Listen for the consonant between two [a] vowels. ';
  }else if(e.kind==='Monophthong' && symbol.includes('̯')){
    context='Listen for the glide into [a]. ';
  }
  const variant=e.variants?.length>1?` The sample and guide use the first variant, [${renderIPA(e.variants[0])}].`:'';
  return `<div class="audio-line">${playBtn(e,true)}<span class="ai-heading">AI approximation</span></div>
    <p class="audio-note">${context}This sample may miss subtle pronunciation differences.${variant}</p>`;
}
function bookmark(e,large=false){
  const on=saved.has(e.id);
  if(large)return button('save','bookmark',on?'Saved':'Save',on?'selected':'',e.id);
  return action('save','bookmark',on?'Remove from saved':'Save sound',e.id,on?'selected':'');
}
function row(e){
  return `<div class="row sound" role="row" data-open="${e.id}">
    <div role="cell" class="letter">${symbol(e)}</div>
    <div role="cell" class="name"><div class="listenbox">${playBtn(e)}</div><div><a href="${href(e)}">${esc(e.name)}</a><small>${e.type} · ${esc(sourceLabel(e.system))}</small></div></div>
    <div role="cell" class="kind">${badge(e)}</div>
    <div role="cell" class="system">${esc(sourceLabel(e.system))}</div>
    <div role="cell" class="row-controls">${action('copy','copy','Copy symbol',e.id)}${bookmark(e)}${icon('right',17)}</div></div>`;
}
function resultFilters(){
  dialog('Filter sounds',`<form id="filter-form"><div class="form-grid">
    ${Object.entries(fields).map(([k,v])=>`<label>${v}<select name="${k}"><option value="">Any ${v.toLowerCase()}</option>${filterValues[k].map(value=>`<option value="${esc(value)}"${state.filters[k]===value?' selected':''}>${esc(k==='system'?sourceLabel(value):value)}</option>`).join('')}</select></label>`).join('')}
    </div><label class="audio-filter">Audio<select name="audio"><option value="">All entries</option>${Object.entries(audioChoices).map(([k,v])=>`<option value="${k}"${state.filters.audio===k?' selected':''}>${v}</option>`).join('')}</select></label>
    <div class="formfoot">${button('clearForm','','Clear all')}<button class="btn primary">Apply filters</button></div></form>`);
  $('#filter-form').onsubmit=ev=>{
    ev.preventDefault();
    state.filters=Object.fromEntries([...new FormData(ev.target)].filter(([,v])=>v));
    if(state.view==='chart'&&state.filters.system&&!['IPA','extIPA','Custom'].includes(state.filters.system))state.view='list';
    close();sync();refresh();
  };
}
function examples(items){
  return `<ul class="examples">${items.map(t=>{
    const id=t.match(/#(\d+)/)?.[1];
    return '<li>'+(id?`<a href="https://phoible.org/inventories/view/${id}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`:renderIPA(t))+'</li>';
  }).join('')}</ul>`;
}
function comparisons(e){
  if(!e.targets?.length)return '';
  const title=e.path?'Vowel targets':'Compare with';
  return `<h2>${title}</h2><div class="comparisons">${e.targets.map(t=>
    `<a href="${href(t)}"><span class="sym">${renderIPA(t.symbol)}</span><span>${esc(t.name)}</span>${icon('right',16)}</a>`
  ).join('')}</div>`;
}
function transcriptionsFor(e){
  if(!e.catalog&&!e.spellings)return '';
  const forms=new Map();
  function include(source,value){
    const label=source==='asjpcode'?'ASJP':source.toUpperCase();
    if(!forms.has(value))forms.set(value,new Set());
    forms.get(value).add(label);
  }
  for(const record of e.catalog||[]){
    include('BIPA',record.symbol);
    for(const [source,value] of record.forms)include(source,value);
  }
  for(const [source,value] of e.spellings||[])include(source,value);
  const note=e.catalog?.some(r=>r.generated)?'<p class="note">CLTS derives this Broad IPA spelling from phonetic features.</p>':'';
  return `<h2>Transcriptions</h2><dl class="forms">${[...forms].map(([value,sources])=>
    `<div><dt>${esc([...sources].join(', '))}</dt><dd>${renderIPA(value)}</dd></div>`
  ).join('')}</dl>${note}`;
}
function detail(e){
  if(!e){
    document.title='Entry unavailable · '+siteName;
    main.innerHTML='<section class="wrap empty"><h1>Entry unavailable</h1><p>Custom sounds are stored in the browser where you created them.</p><a href="#/" class="btn primary">Explore sounds</a></section>';
    return;
  }
  document.title=e.symbol+' · '+e.name+' · '+siteName;
  const personal=e.system==='Custom', IsSound=['Consonant','Vowel'].includes(e.type);
  const usage=e.system==='Unicode'||e.type==='Notation'||e.type==='Diacritic'||e.type==='Suprasegmental';
  const props=Object.entries(features).filter(([k])=>e[k]);
  const inv=e.system==='PHOIBLE'?e.examples:e.inventoryExamples;
  const similar=library.filter(x=>x.id!==e.id&&x.type===e.type).map(x=>[x,props.filter(([k])=>x[k]===e[k]).length+(x.system===e.system?.3:0)+(x.key.startsWith(e.key)?.5:0)]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  main.innerHTML=`<article class="wrap detail">
    <div class="crumb"><a href="${url(state)}" data-do="back">${icon('back',18)} Back to ${state.view==='chart'?'chart':state.view==='categories'?'categories':pageTitle[state.tab].toLowerCase()}</a>
      <div class="actions">${personal?button('edit','edit','Edit sound','',e.id):button('link','link','Copy link')}${bookmark(e,true)}</div></div>
    <div class="detail-top">
      <div class="display-glyph"><span class="sym ${[...e.symbol].length>=6?'wide':''}" style="font-size:${Math.max(32,Math.min(118,235/Math.max(1,[...e.symbol.replace(/\p{M}/gu,'')].length)))}px">${renderIPA(e.symbol)}</span>${action('copy','copy','Copy symbol',e.id)}</div>
      <div><div class="meta">${badge(e)} <span>${esc(sourceLabel(e.system))}</span></div><h1>${esc(e.name)}</h1><p>${esc(e.description)}</p>
      ${audioPanel(e)}</div>
    </div>
    <div class="details">
      <section><h2>${usage?'How to use it':IsSound?'How to pronounce it':'How to produce it'}</h2>
      ${e.variants?.length>1&&e.audioKind!=='ai'?'<p>These are alternative transcriptions. The guide follows the first one.</p>':''}
      <ol class="steps">${e.steps.map(t=>`<li>${renderIPA(t)}</li>`).join('')}</ol>
      <p class="note">${!usage?(personal?'Your pronunciation notes.':e.system==='PHOIBLE'?'An approximate guide based on this transcription. Details vary by language and speaker.':'Use these steps as a starting point. Pronunciation varies by language and speaker.'):'This symbol describes how speech is transcribed.'}</p>
      ${comparisons(e)}
      ${e.system!=='PHOIBLE'&&e.examples?.length?'<h2>Examples and comparisons</h2>'+examples(e.examples):''}
      ${inv?.length?'<h2>Language inventories</h2><p>Listed in '+fmt(e.inventoryCount||inv.length)+' PHOIBLE '+(e.inventoryCount===1?'inventory':'inventories')+'.</p>'+examples(inv):''}
      ${transcriptionsFor(e)}
      </section>
      <aside><h2>At a glance</h2><dl>
      ${e.kind?'<div><dt>Form</dt><dd>'+esc(e.kind)+'</dd></div>':''}
      ${e.path?'<div><dt>Path</dt><dd class="path">'+renderIPA(e.path)+'</dd></div>':''}
      ${e.modern?'<div><dt>Compare</dt><dd class="path">'+renderIPA(e.modern)+'</dd></div>':''}
      ${props.map(([k,v])=>`<div><dt>${v}</dt><dd>${esc(e[k])}</dd></div>`).join('')}
      <div><dt>Unicode</dt><dd class="unicode">${codepoints(e)}</dd></div>
      ${e.character?'<div><dt>Name</dt><dd class="unicode">'+esc(e.character.name)+'</dd></div>':''}
      ${e.character?.block?'<div><dt>Group</dt><dd>'+esc(e.character.block)+'</dd></div>':''}</dl>
      ${personal?button('delete','','Delete sound','danger',e.id):button('clone','plus','Use as template','',e.id)}
      <button class="source-link" data-do="about">About the sources ${icon('info',16)}</button></aside>
    </div>
    ${similar.length?`<section class="related"><h2>Related ${types[e.type].toLowerCase()}</h2><div>${similar.map(([x])=>`<a href="${href(x)}"><span class="sym">${renderIPA(glyph(x))}</span><span>${esc(x.name)}</span></a>`).join('')}</div></section>`:''}
    </article>`;
}
function about(){
  const ext=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
  dialog('About '+siteName,`<div class="article">
    <p>Browse speech sounds, transcription marks, and tone patterns. Select a row to open a guide or use the speaker button to hear a sound. The AI label identifies generated examples.</p>
    <h3>What’s included</h3>
    <p>This edition contains ${fmt(library.length)} reference entries. The combined list brings together chart symbols and documented transcriptions, including variants and combinations. Historical languages and unrecorded speech make a complete list of every sound ever spoken impossible.</p>
    <p>IPA is the International Phonetic Alphabet. The extensions known as extIPA describe additional speech patterns, including those heard in disordered speech. The chart focuses on these two systems. Use the list for the full range of language inventories.</p>
    <h3>Sources and licenses</h3>
    <p>The interactive tables reorganize the ${ext('https://www.internationalphoneticassociation.org/content/chart','International Phonetic Association chart')} and ${ext('https://www.icpla.org.uk/resources','ICPLA extIPA chart')}. Chart adaptations are shared under ${ext('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}. Selected word examples come from the ${ext('https://archive.phonetics.ucla.edu/','UCLA Phonetics Lab Archive')}.</p>
    <p>Inventory entries and language data are adapted from ${ext('https://phoible.org/','PHOIBLE 2.0')} (Steven Moran &amp; Daniel McCloy, eds., 2019), under ${ext('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0')}. The pronunciation steps are approximate interpretations. ${ext('https://github.com/fleroxatin/phonetic-atlas/blob/main/data/INVENTORY.md','Data notes')}</p>
    <p>Additional sounds and spelling correspondences come from ${ext('https://doi.org/10.5281/zenodo.23693169','CLTS 2.3.1')} (List et al., 2026, CC BY 4.0). Practice glides are constructed, not inventory claims. Different spellings can describe the same sound.</p>
    <p>Historical and specialist forms, Voice Quality Symbols, Unicode character data and X-SAMPA mappings are documented in the ${ext('https://github.com/fleroxatin/phonetic-atlas/blob/main/data/REFERENCE.md','reference notes and licenses')}.</p>
    <p>Original recordings stream from Wikimedia Commons. Open “Recording credits” on those sound pages for the author and license. File matches use the ${ext('https://commons.wikimedia.org/wiki/Module:IPA_symbol/data','Commons IPA index')} under CC BY-SA 4.0.</p>
    <p>AI examples use the ${ext('https://huggingface.co/charactr/vocos-mel-24khz','Vocos')} neural vocoder and a phonetic model of resonance, voicing, airflow and timing. These approximations may miss contrasts, especially for rare sounds. Most consonants appear between two [a] vowels. When a vertical bar separates alternatives, the sample uses the first one.</p>
    <p>Gentium, Newsreader, DM Sans and subsets of GNU Unifont are used under the SIL Open Font License.</p>
    <h3>Your library</h3>
    <p>The source label “${esc(siteName)}” identifies sounds you created or imported. Bookmarks and custom sounds stay in this browser. To back them up or transfer them, use Export library in My sounds. Clearing site data removes local entries.</p></div>`,'about-panel');
}
function editor(source,editing=false){
  const e=source||{};
  const type=e.type||'Consonant';
  const field=(name,label,content,attrs='')=>`<label>${label}<input name="${name}" value="${esc(content||'')}" ${attrs}></label>`;
  const marks=['ʃ','ə','ŋ','ɲ','ʔ','ɬ','ø','ʌ','ɯ','ɹ','ʰ','ʷ','ʲ','ː','◌̃','◌̥','◌̩','◌͡◌'];
  dialog(editing?'Edit sound':'Create sound',`<form id="editor">
    <div class="editor-first">${field('symbol','Symbol',e.symbol,'required autofocus class="ipa-input" placeholder="ʃ" maxlength="32" spellcheck="false"')}
    <label>Category<select name="type">${Object.entries(types).map(([k])=>`<option${type===k?' selected':''}>${k}</option>`).join('')}</select></label></div>
    <div class="marks" aria-label="Insert a symbol">${marks.map(s=>`<button type="button" data-insert="${s}" title="Insert ${s}" class="sym">${s}</button>`).join('')}</div>
    ${field('name','Name',e.name,'required maxlength="240" placeholder="Give your sound a name"')}
    <details class="feature-form"><summary>Phonetic features <small>(optional)</small></summary><div class="form-grid">
    ${Object.entries(features).map(([k,label])=>field(k,label,e[k],`list="values-${k}" maxlength="120"`)+`<datalist id="values-${k}">${filterValues[k].map(v=>`<option value="${esc(v)}">`).join('')}</datalist>`).join('')}</div></details>
    <label>Pronunciation or usage<textarea name="steps" rows="3" placeholder="Describe how to make or use it. Start a new line for each step." maxlength="3500" required>${esc((e.steps||[]).join('\n'))}</textarea></label>
    <label>Description <small>(optional)</small><textarea name="description" rows="2" maxlength="1500" placeholder="What makes this sound distinctive?">${esc(e.description)}</textarea></label>
    ${field('examples','Example <small>(optional)</small>',e.examples?.join(' · '),'maxlength="1200" placeholder="A word, language, or comparison"')}
    <p class="note">Saved to My sounds in this browser. You can export a copy at any time.</p>
    <div class="formfoot">${button('close','','Cancel')}<button class="btn primary">${editing?'Save changes':'Create sound'}</button></div>
  </form>`,'create-panel');
  const form=$('#editor');
  form.onsubmit=event=>{
    event.preventDefault();
    const data=Object.fromEntries(new FormData(form));
    for(const n of ['symbol','name','steps'])if(!data[n].trim()){form.elements[n].focus();toast('Please fill out the '+n+' field.');return;}
    const id=editing?e.id:'my-'+crypto.randomUUID();
    const item=cleanEntry({...data,id,steps:data.steps.split(/\n/).map(x=>x.trim()).filter(Boolean),examples:[data.examples.trim()]});
    custom=[item,...custom.filter(x=>x.id!==id)];
    indexEntry(item);
    close();
    const ok=persist();
    if(location.hash===href(item))route();else location.hash=href(item);
    if(ok)toast(editing?'Changes saved':'Added to My sounds');
  };
}
function removeSound(e){
  dialog('Delete sound?',`<p>This removes “${esc(e.name)}” from your library and bookmarks in this browser.</p><div class="formfoot">${button('close','','Cancel')}${button('confirmDelete','','Delete sound','danger',e.id)}</div>`);
}
function download(){
  const file=new Blob([JSON.stringify(backup(),null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(file);a.download=siteName.toLowerCase()+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
$('#import').onchange=async event=>{
  const file=event.target.files[0];if(!file)return;
  event.target.value='';
  try{
    if(file.size>6000000)throw Error();
    const data=JSON.parse(await file.text());
    if(data.version!==1||!Array.isArray(data.custom)||!Array.isArray(data.saved))throw Error();
    const items=data.custom.map(cleanEntry);
    let count=0;
    for(const e of items)if(!byId.has(e.id)){custom.push(e);indexEntry(e);count++;}
    for(const id of data.saved)if(byId.has(id))saved.add(id);
    if(persist())toast(`Imported ${count} new sounds and merged bookmarks`);
    home();
  }catch{toast('Choose a '+siteName+' JSON export under 6 MB.');}
};
async function copyText(s,message){
  try{await navigator.clipboard.writeText(s);toast(message);}
  catch{dialog('Copy manually',`<p>Copy the selected text below.</p><input readonly value="${esc(s)}">`);$('input',panel).select();}
}
let currentAudio=null;
const credit=e=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(e.audio.split('/').pop());
function redrawPlay(e){
  for(const b of $$('[data-do="play"][data-id="'+e.id+'"]'))b.outerHTML=playBtn(e,b.classList.contains('large'));
}
function stopAudio(){
  if(currentAudio){
    const prev=currentAudio;
    currentAudio=null;
    prev.node.pause();
    redrawPlay(prev.entry);
  }
}
async function play(e){
  const same=currentAudio?.entry===e;
  stopAudio();
  if(same||!e.audio)return;
  const node=new Audio(e.audioKind==='ai'?e.audio:'https://upload.wikimedia.org/wikipedia/commons/'+e.audio);
  currentAudio={entry:e,id:e.id,node};
  redrawPlay(e);
  node.onended=()=>{if(currentAudio?.node===node)stopAudio();};
  try{await node.play();}catch{
    if(currentAudio?.node!==node)return;
    stopAudio();
    if(e.audioKind==='ai'){
      dialog('AI sample unavailable','<p>This sample couldn’t play. Check your connection and try again.</p>');
    }else{
      dialog('Recording unavailable',`<p>This recording couldn’t play in your browser. Try the original on Wikimedia Commons.</p><a class="btn primary" href="${credit(e)}" target="_blank" rel="noopener noreferrer">Open recording ↗</a>`);
    }
  }
}
let lastList=null;
function showList(){
  state.view='list';sync();refresh();
}
document.addEventListener('click',ev=>{
  const el=ev.target.closest('a,button,[data-open]');
  if(!el||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
  const d=el.dataset;
  if(d.open){if(!window.getSelection()?.toString())location.hash='#/sound/'+d.open;return;}
  if(d.view){
    if(state.view===d.view)return;
    state.view=d.view;sync();refresh();return;
  }
  if(d.group){
    const next={...state,view:'list',filters:{...state.filters,type:d.group}};
    if(d.source)next.filters.system=d.source;
    location.hash=url(next);return;
  }
  if(d.remove){delete state.filters[d.remove];sync();refresh();return;}
  if(d.insert){
    const field=$('[name=symbol]',panel);
    field.setRangeText(d.insert.replaceAll('◌',''),field.selectionStart,field.selectionEnd,'end');
    field.focus();return;
  }
  const e=byId.get(d.id);
  switch(d.do){
    case 'new':editor();break;
    case 'edit':editor(e,true);break;
    case 'clone':editor(e);break;
    case 'delete':removeSound(e);break;
    case 'confirmDelete':
      byId.delete(e.id);saved.delete(e.id);custom=custom.filter(x=>x.id!==e.id);close();persist();location.hash='#/mine';break;
    case 'more':loadRows();break;
    case 'toList':showList();break;
    case 'about':about();break;
    case 'close':close();break;
    case 'filters':resultFilters();break;
    case 'clearForm':
      $$('#filter-form select').forEach(s=>s.value='');break;
    case 'reset':state.filters={};sync();refresh();break;
    case 'resetAll':
      state.filters={};state.q='';$('#query').value='';sync();refresh();break;
    case 'clear':state.q='';$('#query').value='';sync();refresh();$('#query').focus();break;
    case 'random':if(results.length)location.hash=href(results[Math.floor(Math.random()*results.length)]);break;
    case 'download':download();break;
    case 'upload':$('#import').click();break;
    case 'link':copyText(location.href,'Link copied');break;
    case 'copy':copyText(raw(e),'Symbol copied');break;
    case 'save':
      if(saved.has(e.id))saved.delete(e.id);else saved.add(e.id);
      if(persist())toast(saved.has(e.id)?'Added to Saved':'Removed from Saved');
      if(state.tab==='saved'&&$('#results'))refresh();else el.outerHTML=bookmark(e,el.classList.contains('btn'));
      break;
    case 'play':play(e);break;
    case 'back':
      if(lastList?.url===url(state)&&lastList.last===location.hash){ev.preventDefault(); history.back();}
      break;
  }
});
document.addEventListener('keydown',ev=>{
  if(panel.open||ev.metaKey||ev.ctrlKey||ev.altKey)return;
  if(ev.key==='/'&&$('#query')&&ev.target!==$('#query')){ev.preventDefault();$('#query').focus();}
  if(ev.target===$('#query')){
    if(ev.key==='Escape')$('[data-do="clear"]').click();
    if(ev.key==='Enter'&&results[0]&&!ev.isComposing)location.hash=href(results[0]);
  }
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(){
  stopAudio();close();observer?.disconnect();
  const id=location.hash.match(/^#\/sound\/([^?]+)/)?.[1];
  let scroll=0;
  if(id){
    if($('#results'))lastList={url:url(state),last:location.hash,displayed,top:window.scrollY,pan:$$('.table-scroll,.vowel-wrap').map(el=>el.scrollLeft)};
    state=state||defaults();
    detail(byId.get(id));
  } else {
    state=readState();
    home();
    if(lastList?.url===url(state)){
      while($('#more')&&displayed<Math.min(lastList.displayed,results.length))loadRows();
      scroll=lastList.top;
      $$('.table-scroll,.vowel-wrap').forEach((el,i)=>el.scrollLeft=lastList.pan[i]||0);
    }
    lastList=null;
  }
  updateNav();
  window.scrollTo(0,scroll);
}
window.addEventListener('hashchange',route);
route();
