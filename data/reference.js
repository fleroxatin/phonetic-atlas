const norm = str => str.normalize('NFD').replace(/[͜͡◌]/gu,'').replaceAll('g','ɡ').replaceAll("'",'ʼ');

// Keep existing anchor IDs when an original entry has additional sources.
function buildLibrary(){
  const core=[...window.CORE,...window.EXTENDED];
  const originals=new Map(core.map(e=>[e.type+norm(e.symbol), e]));
  const library=[...core];
  for(const inv of window.INVENTORY){
    const match=originals.get(inv.type+norm(inv.symbol));
    if(match){
      match.inventoryCount=inv.inventoryCount;
      match.inventoryExamples=inv.examples;
      match.aliases=[...(match.aliases||[]),...(inv.aliases||[])];
    } else library.push(inv);
  }
  // Only the original sound set has audio files and chart positions.
  const originalIds=new Set(library.map(e=>e.id));
  extendReference(library,norm);
  return {library,originalIds};
}

// Extend the library after the original IPA, extIPA and PHOIBLE merge.
// Sources describe *notations*, not necessarily unique phonetic contrasts.
function extendReference(library,norm){
  const key=s=>[...s].map(c=>c.codePointAt(0).toString(16)).join('-');
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const titles={napa:'NAPA',upa:'UPA',gld:'GLD',asjpcode:'ASJP'};
  const full={NAPA:'North American Phonetic Alphabet',UPA:'Uralic Phonetic Alphabet',
    GLD:'Global Lexicostatistical Database',ASJP:'Automated Similarity Judgment Program',
    'X-SAMPA':'Extended Speech Assessment Methods Phonetic Alphabet'};
  const equivalents=new Map();
  const first=new Map();
  const aliases=(entry,...values)=>{(entry.aliases??=[]).push(...values.filter(Boolean));};
  function register(entry){
    const k=norm(entry.symbol);
    if(!first.has(k))first.set(k,entry);
    const id=entry.type+k;
    if(!equivalents.has(id))equivalents.set(id,entry);
  }
  library.forEach(register);
  function add(system,symbol,type,name,description,steps,info={}){
    const e={id:system.toLowerCase()+'-'+key(symbol),system,symbol,type,name,description,steps,...info};
    library.push(e);
    register(e);
    return e;
  }
  const mannerHints={
    stop:'Make a complete closure and briefly hold back the airflow.',
    nasal:'Lower the soft palate so that air can pass through the nose.',
    trill:'Let airflow set the articulator into repeated vibration.',
    tap:'Use a single quick contact rather than a sustained closure.',
    approximant:'Approach the place of articulation without sustained friction.',
    fricative:'Maintain a narrow gap to create audible friction.',
    affricate:'Release the closure into friction as one gesture.',
    click:'Make front and back closures. The front release produces the click.',
    'nasal-click':'Combine a click closure with resonance through the nose.',
    implosive:'Listen for the change in pressure inside the oral closure, not an ordinary outward burst.'
  };
  const placeName=p=>p.replaceAll('-and-','–').replace('post-alveolar','postalveolar').replace('labio-dental','labiodental')
    .replace('labio-velar','labial-velar').replace('labio-palatal','labial-palatal');
  const readable=s=>s.replaceAll('_',' ').replaceAll('with-','with ').replaceAll('-release',' release')
    .replaceAll('mid-long','half-long').replaceAll('post-alveolar','postalveolar').replaceAll('labio-dental','labiodental')
    .replaceAll('devoiced voiced','devoiced').replaceAll('revoiced voiceless','voiced').replaceAll('-and-','–');
  function consonant(symbol,title,place,manner,voice){
    const p=placeName(place);
    const m=manner==='stop'?'plosive':manner==='tap'?'tap or flap':manner;
    const lateral=title.includes(' lateral ')&&['approximant','fricative','affricate'].includes(manner);
    const v=title.includes('devoiced ')?'voiceless':title.includes('revoiced ')?'voiced':voice;
    const steps=[mannerHints[manner]||'The base letter leaves the manner of articulation unspecified.'];
    if(!p.startsWith('unspecified'))steps.unshift('Use '+p+' articulation for the main constriction.');
    if(v==='voiceless')steps.push('The main gesture is voiceless. A neighboring gesture may still be voiced.');
    if(v==='voiced')steps.push('Use vocal fold vibration for the voiced portion.');
    if(lateral)steps.push('Direct the airflow along the side of the tongue.');
    if(title.includes('pre-nasalized'))steps.unshift('Begin with a brief nasal onset before the main constriction.');
    if(title.includes('palatalized'))steps.push('Raise the tongue body toward the hard palate during the sound.');
    if(title.includes('labialized'))steps.push('Add lip rounding to the main gesture.');
    if(title.includes('aspirated')&&!title.includes('pre-'))steps.push('Listen for a breathy interval after the release.');
    if(title.includes('unreleased'))steps.push('Keep the closure without an audible final burst.');
    if(title.includes(' long ')||title.startsWith('long '))steps.push('Lengthen the gesture relative to a short consonant.');
    return {place:cap(p),manner:cap((lateral?'lateral ':'')+m),voice:cap(v),steps,
      description:'CLTS analyzes ['+symbol+'] as a '+readable(title)+'. The segment can include several coordinated gestures.'};
  }
  function vowel(symbol,title,h,b,r){
    const features={height:cap(h),backness:cap(b),rounding:cap(r),kind:'Monophthong'};
    const quality=h+' '+b+' '+r+' vowel';
    const parts=title.split(' ').filter(t=>![h,b,r,'vowel'].includes(t));
    const extra=readable(parts.join(' '));
    const info=/[ɿʅʮʯ]/u.test(symbol)?
      {steps:['Compare this apical vowel notation with the corresponding sibilant in the original transcription.',
        'Treat the syllabic part as the nucleus; not all descriptions analyze it as a vowel.']}:
      window.describeVowel(symbol);
    return {...features,name:cap((extra?extra+' ':'')+quality),steps:info.steps,
      description:'The reference position for ['+symbol+'] is a '+quality+'.'+(extra?' CLTS also specifies: '+extra+'.':'')};
  }
  function catalogSound(symbol,title,kind,fields){
    if(kind==='diphthong')return window.describeVowel(symbol);
    if(kind==='vowel')return vowel(symbol,title,...fields);
    if(kind==='consonant')return consonant(symbol,title,...fields);
    if(kind==='cluster'){
      const [a,b]=readable(title).slice(5,-8).split(' to ');
      return {kind:'Cluster',name:'Cluster: '+a+' to '+b,
        description:'CLTS describes ['+symbol+'] as a sequence of two consonantal targets.',
        steps:['Start with the '+a+'.','Continue into the '+b+' without adding a vowel.']};
    }
    const levels=[...symbol].map(c=>'⁰¹²³⁴⁵'.indexOf(c));
    const pitches=['neutral','low','mid-low','mid','mid-high','high'];
    const path=levels.map(n=>pitches[n]).join(' to ');
    return {kind:'Tone',name:'Tone: '+path,description:'Pitch sequence '+symbol+' in the CLTS tone system. Pitch levels are relative to the speaker.',
      steps:['Use a comfortable sustained vowel.',levels[0]===0?'Use the neutral tone of the relevant variety.':'Trace the pitch pattern: '+path+'.']};
  }
  const maps=new Map();
  function addMapping(system,spelling,e){
    (e.spellings??=[]).push([system,spelling]);
    aliases(e,spelling,system);
    if(spelling===e.symbol)return;
    const id=system+':'+spelling;
    if(!maps.has(id))maps.set(id,{system,spelling,targets:new Set()});
    maps.get(id).targets.add(e);
  }
  for(const [symbol,title,generated,forms,...fields] of window.CLTS){
    const kind=title.split(' ').at(-1);
    const type=kind==='cluster'?'Consonant':kind==='diphthong'?'Vowel':cap(kind);
    let e=equivalents.get(type+norm(symbol));
    if(!e){
      const info=catalogSound(symbol,title,kind,fields);
      e=add('CLTS',symbol,type,info.name||cap(readable(title)),info.description,info.steps,info);
    }
    (e.catalog??=[]).push({symbol,title,generated,forms});
    aliases(e,'CLTS','BIPA',symbol,title,kind);
    for(const [dataset,spelling] of forms){
      aliases(e,dataset,spelling);
      if(titles[dataset])addMapping(titles[dataset],spelling,e);
    }
  }
  const nonstandard=new Set(['ɿ','ʅ','ʮ','ʯ','ᵻ','ᵿ','ᴇ','ꬳ','ⱻ','ɫ','ᶑ','𝼊','ʍ']);
  for(const [symbol,name,modern,comment] of window.HISTORICAL){
    const specialist=nonstandard.has(symbol);
    const type=symbol.includes('◌')?'Diacritic':'Notation';
    const e=add(specialist?'Specialist':'Historical',symbol,type,name,
      comment||'A single letter used in earlier transcription practice. Its modern comparison uses separate characters.',
      [modern?'Compare '+symbol+' with '+modern+' in a modern transcription.':'Look for a description of the intended gesture in the original source.',
       'Retain the original spelling when quoting a transcription.'],
      {modern,aliases:[modern,specialist?'specialist nonstandard alternative':'historical obsolete legacy retired former IPA']});
    const target=modern&&first.get(norm(modern));
    if(target)e.targets=[target];
    if(/[ʇʖʗɼɩɷ]/u.test(symbol))aliases(e,'Kiel 1989');
    if(/[ʦʣʧʤʨʥ]/u.test(symbol))aliases(e,'ligature digraph');
    if(/[ɿʅʮʯ]/u.test(symbol))aliases(e,'sinology sinological Chinese apical vowels');
  }
  for(const [symbol,spelling] of window.XSAMPA){
    const e=first.get(norm(symbol));
    if(e)addMapping('X-SAMPA',spelling,e);
  }
  // A separate, explicitly non-inventory layer covers vowel glides not in either catalog.
  const vowels=window.CORE.filter(e=>e.type==='Vowel');
  for(const e of vowels)e.kind='Monophthong';
  for(const a of vowels)for(const b of vowels){
    const symbol=a.symbol+b.symbol;
    if(a===b||equivalents.has('Vowel'+norm(symbol)))continue;
    const info=window.describeVowel(symbol);
    const e=add('Practice',symbol,'Vowel',info.name,info.description,info.steps,info);
    e.description='Constructed transition for practice, not a claim about a language inventory. '+info.description;
  }
  for(const e of library){
    if(!e.path)continue;
    const targets=[...e.path.matchAll(/\[([^\]]+)\]/gu)].map(m=>m[1]);
    e.targets=targets.map(w=>{
      const exact=equivalents.get('Vowel'+norm(w));
      if(exact)return exact;
      const info=window.describeVowel(w);
      info.description='Practice target extracted from a vowel sequence, not a separate inventory claim. '+info.description;
      return add('Practice',w,'Vowel',info.name,info.description,info.steps,info);
    });
    aliases(e,e.kind,e.path,targets.join(' to '),targets.join(' -> '));
  }
  for(const {system,spelling,targets} of maps.values()){
    const refs=[...targets];
    const reference=refs.map(r=>'['+r.symbol+']').join(' or ');
    const name=refs.length>1?'Alternative readings of '+spelling:refs[0].name;
    const e=add(system,spelling,'Notation',name,
      full[system]+' spelling for '+reference+'. This is a transcription correspondence, not a new IPA letter.',
      ['Read the spelling in the context of '+system+'.','Compare the corresponding '+(system==='X-SAMPA'?'IPA':'CLTS')+' form: '+reference+'.'],
      {targets:refs,aliases:[full[system],...refs.map(x=>x.symbol)]});
    if(system==='NAPA')aliases(e,'Americanist American phonetics');
    if(system==='X-SAMPA')aliases(e,'xsampa SAMPA ASCII');
  }

  for(const [kind,items] of Object.entries(window.VOICE_QUALITY)){
    for(const [sign,name,alias] of items){
      const symbol='{'+sign+'}';
      add('VoQS',symbol,'Notation',name,'Voice Quality Symbols: '+kind.toLowerCase()+'. This label describes a stretch of speech, not a single phoneme.',
        ['Place the label inside the opening brace and repeat it before the closing brace.',
         'For example, {'+sign+' aba '+sign+'} applies the setting to the entire sequence [aba].',
         'Where a degree is specified, a numeral before the label indicates its strength.'],
        {kind,aliases:['voice quality symbols',sign,alias||'',kind]});
    }
  }
  const extForms=[
    ['ʰː','Lengthened aspiration','ʰʰ','An alternative to writing the aspiration sign twice.'],
    ['p\\p\\p','Reiterated bilabial closure','\\','The backslashes indicate repetition of the articulated segment.'],
    ['s͢θ','Sliding sibilant to dental fricative','͢','A linking arrow indicates a continuous shift between two gestures.'],
    ['s𐞐','Velopharyngeal friction accompanying [s]','𐞐','The raised fricative sign marks an accompanying sound.'],
    ['(m)','Silent bilabial nasal gesture','( )','The parentheses enclose the articulation made without an audible segment.'],
    ['⸨cough⸩','Extraneous cough','⸨ ⸩','Double parentheses delimit noise outside the speech transcription.'],
    ['{f aba f}','Loud speech span','{f}','The two dynamic labels enclose the affected speech.'],
    ['{p aba p}','Quiet speech span','{p}','Repeated labels limit the setting to the enclosed speech.']
  ];
  for(const [symbol,name,base,description] of extForms){
    const target=first.get(norm(base));
    add('extIPA',symbol,'Notation',name,description,
      ['Identify the scope of the mark '+base+'.','Compare the marked example with the unmarked transcription.'],
      {kind:'Example',targets:target?[target]:[],aliases:['extIPA example clinical transcription']});
  }
  const byChar=new Map();
  for(const e of library){
    const c=e.symbol.replaceAll('◌','');
    if([...c].length!==1)continue;
    if(!byChar.has(c))byChar.set(c,[]);
    byChar.get(c).push(e);
  }
  for(const [c,name,block,combining,base] of window.CHARACTERS){
    let entries=byChar.get(c);
    if(!entries){
      const symbol=combining?'◌'+c:c;
      const type=combining?'Diacritic':block==='Modifier Tone Letters'?'Tone':'Notation';
      const e=add('Unicode',symbol,type,cap(name.toLowerCase()),
        'A character in the '+block+' group. Unicode encodes the written form; a transcription key determines its phonetic value.',
        [combining?'Place this combining character after the base letter. The dotted circle is only a placeholder.':
          base?'This character has a compatibility mapping to ['+base+']. The modifier and base are different characters.':'Use the code point to distinguish this symbol from visually similar forms.',
          'Check which transcription system is used before assigning a pronunciation.']);
      const target=base&&first.get(norm(base));
      if(target)e.targets=[target];
      entries=[e];
    }
    for(const e of entries){
      e.character={name,block};
      aliases(e,name,block,'Unicode',base);
      const cp=c.codePointAt(0);
      if(cp>=0x1d00&&cp<=0x1d6a)aliases(e,'Uralic phonetics');
      if(cp>=0x1ab0&&cp<=0x1aba)aliases(e,'Teuthonista German dialectology');
      if(cp>=0x1df68&&cp<=0x1df8f)aliases(e,'English Phonotypic Alphabet historical Pitman Ellis');
      if(cp>=0x1df57&&cp<=0x1df59)aliases(e,'RFE Revista de Filologia Espanola');
      if(cp>=0x1ae8&&cp<=0x1aeb)aliases(e,'extended IPA positional variant extIPA');
      if(cp>=0x1ae6&&cp<=0x1ae7)aliases(e,'historical IPA');
      if(cp>=0x1dfeb&&cp<=0x1dff2)aliases(e,'sinological');
      if(cp>=0x1ad9&&cp<=0x1add)aliases(e,'Harrington');
    }
  }
  for(const [c,name] of Object.entries(window.CHAR_NAMES)){
    for(const e of byChar.get(c)||[]){
      if(!e.character){
        e.character={name};
        aliases(e,name,'Unicode');
      }
    }
  }
}
