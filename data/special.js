// Spelling comparisons are contextual, not automatic substitutions. See REFERENCE.md.
window.HISTORICAL = [
  ['ʇ','Dental click','ǀ','Earlier IPA click letter, replaced at Kiel in 1989.'],
  ['ʗ','Alveolar click','ǃ','The stretched c was superseded by a click letter shaped like an exclamation mark in 1989.'],
  ['ʖ','Lateral click','ǁ','The inverted glottal stop was superseded by the double-bar click letter in 1989.'],
  ['ʞ','Former velar click letter','','Withdrawn in 1970. Later authors have used turned k for different click mechanisms; check the source key.'],
  ['ɼ','Fricated alveolar trill','r̝','Earlier letter used for Czech ř. The 1989 revision favored a trill with a raising mark.'],
  ['ɩ','Near-close near-front unrounded vowel','ɪ','Latin iota was an alternative until 1989. Do not confuse it with Greek iota.'],
  ['ɷ','Near-close near-back rounded vowel','ʊ','Closed omega was an alternative until 1989.'],
  ['ʚ','Open-mid central rounded vowel','ɞ','An older chart shape with the opposite orientation from the modern letter.'],
  ['ǥ','Voiced velar fricative','ɣ','Older g with stroke; the IPA adopted gamma for this use in 1931.'],
  ['ʆ','Palatalized voiceless postalveolar fricative','ʃʲ','Earlier curled esh. Some descriptions instead intend an alveolo-palatal articulation.'],
  ['ʓ','Palatalized voiced postalveolar fricative','ʒʲ','Earlier curled ezh. Check whether the source distinguishes this from [ʑ].'],
  ['ƻ','Voiced alveolar affricate','d͡z','Barred two, an earlier single-letter spelling.'],
  ['ƪ','Rounded voiceless palatal fricative','çʷ','An older letter used for a rounded palatal or postalveolar sound.'],
  ['ƺ','Rounded voiced palatal fricative','ʝʷ','An older tailed ezh spelling. Place of articulation depends on the source.'],
  ['σ','Labialized voiceless sibilant','sʷ','An earlier symbol used for whistled or rounded sibilants. The precise gesture varies.'],
  ['ƥ','Voiceless bilabial implosive','ɓ̥'],['ƭ','Voiceless alveolar implosive','ɗ̥'],
  ['ƈ','Voiceless palatal implosive','ʄ̊'],['ƙ','Voiceless velar implosive','ɠ̊'],
  ['ʠ','Voiceless uvular implosive','ʛ̥'],
  ['ʦ','Voiceless alveolar affricate','t͡s'],['ʣ','Voiced alveolar affricate','d͡z'],
  ['ʧ','Voiceless postalveolar affricate','t͡ʃ'],['ʤ','Voiced postalveolar affricate','d͡ʒ'],
  ['ʨ','Voiceless alveolo-palatal affricate','t͡ɕ'],['ʥ','Voiced alveolo-palatal affricate','d͡ʑ'],
  ['◌̫','Labialization','◌ʷ','An older combining mark resembling a small w under the consonant.'],
  ['◌̡','Palatalization hook','◌ʲ','The attached hook is common in older transcriptions, including precomposed letters.'],
  ['◌̢','Retroflex hook for vowel coloring','◌˞','This comparison is for r-colored vowels, not retroflex consonant letters.'],
  ['◌̇','Palatalization dot','◌ʲ','This earlier use of the dot above was withdrawn in 1976.'],
  ['◌̑','Older non-syllabic mark','◌̯','The inverted breve above occurs in older descriptions. Check the key before converting it.'],
  ['ɿ','Unrounded apical dental vowel','z̩','Sinological notation. A syllabic fricative is one interpretation, not an exact equivalent in every analysis.'],
  ['ʅ','Unrounded apical retroflex vowel','ʐ̩','Sinological notation for the nucleus after a retroflex sibilant.'],
  ['ʮ','Rounded apical dental vowel','z̩ʷ','Sinological notation, rounded counterpart of [ɿ].'],
  ['ʯ','Rounded apical retroflex vowel','ʐ̩ʷ','Sinological notation, rounded counterpart of [ʅ].'],
  ['ᵻ','Near-close central unrounded vowel','ɪ̈','Barred small capital i. Also used as a cover symbol in English dictionaries.'],
  ['ᵿ','Near-close central rounded vowel','ʊ̈','Barred upsilon. A dictionary may use this as a cover symbol rather than a narrow vowel quality.'],
  ['ᴇ','Mid front unrounded vowel','e̞','Small capital e has several specialist interpretations. This is a mid-vowel use.'],
  ['ꬳ','Close-mid central unrounded vowel','ɘ','Teuthonista spelling with a barred e.'],
  ['ⱻ','Devoiced mid central vowel','ə̥','Uralicist small capital turned e.'],
  ['ɫ','Velarized alveolar lateral approximant','lˠ','Dark l. A middle tilde can also indicate pharyngealization. This spelling remains in use.'],
  ['ᶑ','Voiced retroflex implosive','ɗ̢','Specialist letter formed on the model of the other implosives.'],
  ['𝼊','Retroflex click','','A retroflex click letter outside the main printed chart. Compare the distinct alveolar click [ǃ].'],
  ['ʍ','Voiceless labial-velar approximant','w̥','An approximant interpretation of a letter also used as a fricative on the IPA chart.']
];
for(const [start,bases] of [
  [0x1d80,[...'bdfɡklmnprsʃvxz']],
  [0x1df12,['d͡ʒ','ɬ','ŋ','ɹ','ɾ','t͡ʃ','ʒ']],
  [0x1df2d,['ɗ','d͡z','ð','ɢ','ɣ','ħ','ɸ','q','ʀ','ʁ','ɽ','t͡s','ʋ','ʕ','β','θ','χ']]
]){
  bases.forEach((base,i)=>HISTORICAL.push([String.fromCodePoint(start+i),'Palatal hook on ['+base+']',base+'ʲ',
    'An attached palatal hook marks a secondary palatal gesture. The encoding date of a character need not be the date of the notation.']));
}
for(const [letter,base] of Object.entries({'ᶏ':'a','ᶐ':'ɑ','ᶒ':'e','ᶓ':'ɛ','ᶔ':'ɜ','ᶕ':'ə','ᶖ':'i','ᶗ':'ɔ','ᶙ':'u'})){
  HISTORICAL.push([letter,'R-colored ['+base+'] with retroflex hook',base+'˞','An older joined form of a rhotic vowel. Compare the separate rhoticity mark.']);
}
[...'bdfmnprɾstz'].forEach((base,i)=>HISTORICAL.push([String.fromCodePoint(0x1d6c+i),'Middle tilde on ['+base+']',base+'̴',
  'The middle tilde can mark velarization or pharyngealization. Check which interpretation the original author uses.']));

// Voice Quality Symbols: Ball, Esling & Dickson (2016), via ICPLA.
window.VOICE_QUALITY = {
  'Airstream':[
    ['ↀ','Buccal airstream'],['Œ','Oesophageal speech','esophageal'],
    ['↓','Pulmonic ingressive speech'],['Ю','Tracheo-oesophageal speech','tracheoesophageal']
  ],
  'Phonation':[
    ['V','Modal voice'],['F','Falsetto'],['W','Whisper'],['C','Creak'],
    ['Ṿ','Whispery voice','murmur'],['V̰','Creaky voice','vocal fry'],['V̤','Breathy voice'],
    ['V!','Harsh voice'],['F̣','Whispery falsetto'],['F̰','Creaky falsetto'],
    ['F!','Harsh falsetto'],['C!','Harsh creak'],['Ṿ!','Harsh whispery voice'],
    ['V̰!','Harsh creaky voice'],['V̰̣','Whispery creaky voice'],['V̰̣!','Harsh whispery creaky voice'],
    ['F̰̣','Whispery creaky falsetto'],['F̰̣!','Harsh whispery creaky falsetto'],
    ['V͉','Slack voice','lax voice'],['V͈','Pressed phonation','tight voice'],
    ['V‼','Ventricular phonation','V!!'],['V̬‼','Diplophonia','V̬!!'],['Ṿ‼','Whispery ventricular phonation','Ṿ!!'],
    ['V𐞀','Aryepiglottic phonation'],['ꟿ','Spasmodic dysphonia'],['И','Electrolarynx phonation','electrolaryngeal']
  ],
  'Larynx height':[['L̝','Raised larynx'],['L̞','Lowered larynx']],
  'Lip setting':[
    ['Vꟹ','Open rounded labialized voice'],['Vʷ','Close rounded labialized voice'],
    ['V͍','Spread-lip voice'],['Vᶹ','Labiodentalized voice']
  ],
  'Tongue setting':[
    ['V̺','Apical voice','linguo-apicalized'],['V̻','Laminal voice','linguo-laminalized'],
    ['V˞','Retroflex voice'],['V̪','Dentalized voice'],['V͇','Alveolarized voice'],
    ['V͇ʲ','Palatoalveolarized voice'],['Vʲ','Palatalized voice'],['Vˠ','Velarized voice'],
    ['Vʶ','Uvularized voice'],['Vˤ','Pharyngealized voice'],['V̙ˤ','Laryngopharyngealized voice'],
    ['Vꟸ','Faucalized voice'],['Θ','Protruded tongue']
  ],
  'Velum setting':[['Ṽ','Nasalized voice'],['V͊','Denasalized voice']],
  'Jaw setting':[
    ['J̞','Open jaw'],['J̝','Close jaw'],['J͔','Right-offset jaw'],['J͕','Left-offset jaw'],['J̟','Protruded jaw']
  ]
};
