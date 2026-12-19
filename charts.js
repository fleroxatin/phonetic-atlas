'use strict';

function charts(entries){
  const places=['Bilabial','Labiodental','Dental','Alveolar','Postalveolar','Retroflex','Palatal','Velar','Uvular','Pharyngeal','Glottal'];
  const extended=['Labioalveolar','Dentolabial','Bidental','Linguolabial','Interdental','Lower alveolar','Velodorsal','Velopharyngeal','Upper pharyngeal'];
  const manners=['Plosive','Nasal','Trill','Tap or flap','Fricative','Lateral fricative','Approximant','Lateral approximant','Nasal fricative','Mediolateral fricative','Percussive'];
  const full=entries.filter(e=>e.system!=='Custom');
  const used=new Set();
  function cell(e){used.add(e);return symbol(e,'tile');}
  function panelBlock(title,html,hint=''){
    return `<section class="chart-block"><h2>${title}</h2>${hint?'<p>'+hint+'</p>':''}${html}</section>`;
  }
  function table(columns,heading){
    const sounds=full.filter(e=>e.type==='Consonant'&&columns.includes(e.place)&&manners.includes(e.manner));
    if(!sounds.length)return '';
    const cols=columns.filter(c=>sounds.some(e=>e.place===c)||columns===places&&sounds.length>30);
    const rows=manners.filter(r=>sounds.some(e=>e.manner===r));
    return panelBlock(heading,`<div class="table-scroll" tabindex="0" role="region" aria-label="${heading} table"><table>
    <thead><tr><th scope="col">Manner</th>${cols.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr><th scope="row">${r}</th>${cols.map(c=>{
      const list=sounds.filter(e=>e.place===c&&e.manner===r);
      return `<td class="${list.length?'':'vacant'}"><div class="pair">${['Voiceless','Voiced'].map(side=>'<div>'+list.filter(e=>side===(e.voice||'Voiceless')).map(cell).join('')+'</div>').join('')}</div></td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`);
  }
  function strip(title,items,hint=''){
    if(!items.length)return '';
    return panelBlock(title,'<div class="chart-strip">'+items.map(e=>`<div>${cell(e)}<a href="${href(e)}">${esc(e.name)}</a></div>`).join('')+'</div>',hint);
  }
  function vowels(){
    const all=full.filter(e=>e.type==='Vowel');
    if(!all.length)return '';
    const positions=[
      [60,44,'iy'],[350,44,'ɨʉ'],[640,44,'ɯu'],[208,99,'ɪʏ'],[550,99,'ʊ'],
      [128,154,'eø'],[384,154,'ɘɵ'],[640,154,'ɤo'],[401,209,'ə'],
      [196,264,'ɛœ'],[418,264,'ɜɞ'],[640,264,'ʌɔ'],[230,319,'æ'],[435,319,'ɐ'],
      [264,374,'aɶ'],[640,374,'ɑɒ']
    ];
    const diagram=`<div class="vowel-wrap"><div class="vowel-plot">
    <svg viewBox="0 0 710 418" aria-hidden="true">
      <path d="M60 44H640V374H264ZM128 154H640M196 264H640M350 44L452 374" fill="none" stroke="#a8bfb4" stroke-width="1.5"/>
      <g fill="#556e60" font-size="15" text-anchor="middle"><text x="60" y="15">Front</text><text x="350" y="15">Central</text><text x="640" y="15">Back</text></g>
      <g fill="#556e60" font-size="14" text-anchor="end">${['Close','Near-close','Close-mid','Mid','Open-mid','Near-open','Open'].map((h,i)=>`<text x="${i*34+4}" y="${49+i*55}">${h}</text>`).join('')}</g>
    </svg>
    ${positions.map(([x,y,str])=>{
      const vs=all.filter(e=>str.includes(e.symbol));
      return `<div class="vowels" style="left:${x}px;top:${y}px">${vs.filter(e=>e.rounding!=='Rounded').map(cell).join('')}<i></i>${vs.filter(e=>e.rounding==='Rounded').map(cell).join('')}</div>`;
    }).join('')}</div></div>`;
    const rest=all.filter(e=>!used.has(e));
    return panelBlock('Vowels', (all.length>rest.length?diagram:'')+'<div class="extra-vowels">'+rest.map(cell).join('')+'</div>','In pairs, the unrounded vowel is on the left and the rounded vowel is on the right.');
  }
  const first=table(places,'Consonants');
  const second=table(extended,'Additional extIPA places');
  const nonpulmonic=strip('Non-pulmonic consonants',full.filter(e=>['Click','Implosive','Ejective','Ejective fricative'].includes(e.manner)));
  const others=strip('Other consonants and combinations',full.filter(e=>e.type==='Consonant'&&!used.has(e)));
  return `<div class="key"><span class="IPA sym tile">p</span> IPA <span class="extIPA sym tile">ʬ</span> extIPA <p>Select a symbol for its guide. In consonant pairs, the voiced sound is on the right.</p></div>`+
    first+second+vowels()+nonpulmonic+others+['Diacritic','Suprasegmental','Tone','Notation'].map(type=>strip(types[type],full.filter(e=>e.type===type))).join('')+
    strip('My sounds',entries.filter(e=>e.system==='Custom'));
}
