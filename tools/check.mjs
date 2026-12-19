// Offline validation and optional flat export of the same static data used in the UI.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';

const context=createContext({});
context.window=context;
for(const name of ['core','extended','inventory','reference-data','special','reference']){
  const file=new URL('../data/'+name+'.js',import.meta.url);
  runInContext(readFileSync(file,'utf8'),context,{filename:file.pathname});
}
const {library,originalIds}=context.buildLibrary();
const ids=new Set(library.map(e=>e.id));
assert.equal(originalIds.size,3379);
assert.equal(ids.size,library.length,'Each reference must have a unique URL');
assert.equal(library.filter(e=>e.catalog).length,8765);
assert.equal(library.filter(e=>e.system==='VoQS').length,56);
assert.equal(library.filter(e=>e.system==='Historical'||e.system==='Specialist').length,103);
assert.equal(library.reduce((n,e)=>n+(e.spellings||[]).filter(([s])=>s==='X-SAMPA').length,0),context.XSAMPA.length);
const characters=new Set(library.filter(e=>e.character).map(e=>e.symbol.replaceAll('◌','')));
for(const [c] of context.CHARACTERS)assert.ok(characters.has(c),c);

const glides=new Map();
for(const e of library){
  assert.ok(e.symbol&&e.name&&e.description&&e.steps.length,e.id);
  assert.doesNotMatch([e.name,e.description,...e.steps].join(' '),/undefined|NaN|�/,e.id);
  for(const t of e.targets||[])assert.ok(ids.has(t.id),e.id);
  if(e.kind!=='Diphthong'&&e.kind!=='Triphthong')continue;
  assert.equal(e.targets.length,e.kind==='Diphthong'?2:3,e.symbol);
  assert.equal(e.targets.map(t=>t.symbol).join(''),e.symbol,e.path);
  assert.equal(e.targets.map(t=>'['+t.symbol+']').join(' → '),e.path);
  assert.ok(e.name.startsWith(e.kind+': '),e.name);
  assert.doesNotMatch(e.name,/[→\[\]]/);
  assert.equal(e.name.split(' vowel to ').length,e.targets.length,e.name);
  assert.ok(e.name.endsWith(' vowel'),e.name);
  glides.set(e.symbol,e);
}
assert.equal(glides.get('ao').name,'Diphthong: open front unrounded vowel to close-mid back rounded vowel');
assert.equal(glides.get('ao').id,'inv-61-6f');
assert.equal(glides.get('ao').targets[1].symbol,'o');
const vowels=context.CORE.filter(e=>e.type==='Vowel');
for(const a of vowels)for(const b of vowels){
  if(a!==b)assert.ok(glides.has(a.symbol+b.symbol),a.symbol+b.symbol);
}
const counts={};
for(const e of library)counts[e.system]=(counts[e.system]||0)+1;
console.log(library.length,'references,',glides.size,'named transitions,',vowels.length*(vowels.length-1),'basic pairs.',counts);

if(process.argv[2]==='--export'){
  const base='https://github.com/fleroxatin/phonetic-atlas/blob/main/';
  const output={
    name:'Phonarium',formatVersion:1,
    homepage:'https://fleroxatin.github.io/phonetic-atlas/',
    notes:[base+'README.md',base+'data/INVENTORY.md',base+'data/REFERENCE.md'],
    sources:[
      'International Phonetic Association and ICPLA charts; adaptations CC BY-SA 4.0',
      'PHOIBLE 2.0, Moran and McCloy (eds.), 2019, CC BY-SA 3.0 https://phoible.org/',
      'CLTS 2.3.1, List et al., 2026, CC BY 4.0 https://doi.org/10.5281/zenodo.23693169',
      'VoQS, Ball, Esling and Dickson, 2016 https://www.icpla.org.uk/resources',
      'Unicode 18.0 UCD, Unicode, Inc. and PanPhon X-SAMPA, see included license texts'
    ],
    licenses:Object.fromEntries(['Unicode','Panphon'].map(k=>[k,readFileSync(new URL('../data/'+k+'-LICENSE.txt',import.meta.url),'utf8')])),
    counts,
    entries:library.map(({targets,...e})=>targets?{...e,targets:targets.map(t=>t.id)}:e)
  };
  writeFileSync(process.argv[3],JSON.stringify(output)+'\n',{flag:'wx'});
}
