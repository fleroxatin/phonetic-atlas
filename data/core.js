// Adapted from the International Phonetic Association's IPA chart, with
// original practice notes, broad example words and additional transcriptions.
// https://www.internationalphoneticassociation.org/content/chart
// Chart adaptation licensed under https://creativecommons.org/licenses/by-sa/4.0/
// Examples are listening guides. Their exact realizations vary by speaker.
// Selected Taa, Ewe, Titan, Melpa and Sindhi forms from the UCLA Phonetics Lab Archive
// (https://archive.phonetics.ucla.edu/, languages NMN, EWE, TTV, MED and SND).
(() => {
  'use strict';
  const entries = [];
  const voiced = 'Voiced';
  const voiceless = 'Voiceless';

  function add(symbol, name, type, features, description, steps, examples, aliases) {
    const id = 'ipa-' + name.toLowerCase().replace(/[^a-z]+/g, '-');
    const entry = { id, symbol, name, type, system: 'IPA', ...features, description, steps };
    if (examples?.length) entry.examples = [].concat(examples);
    if (aliases?.length) entry.aliases = [].concat(aliases);
    entries.push(entry);
  }

  function consonant(symbol, place, manner, voice, description, steps, examples, aliases, name) {
    const features = { place, manner };
    if (voice) features.voice = voice;
    const label = name || [voice, place.toLowerCase(), manner.toLowerCase()].join(' ');
    add(symbol, label, 'Consonant', features, description, steps, examples, aliases);
  }

  const seals = {
    Bilabial: 'Bring both lips together and relax your tongue.',
    Labiodental: 'Touch your lower lip to the edges of your upper front teeth.',
    Alveolar: 'Touch the ridge just behind your top teeth with the tip or blade of your tongue.',
    Retroflex: 'Draw the tongue tip back and curl it slightly up to touch just behind the tooth ridge.',
    Palatal: 'Keep the tongue tip low. Press the front of the tongue body against the hard palate.',
    Velar: 'Raise the back of your tongue until it touches the soft palate, as at the start of [ka].',
    Uvular: 'Move the closure of [k] farther back, to the very end of the soft palate near the uvula.'
  };

  function stops(place, a, b, where, exampleA, exampleB) {
    const release = 'Open the closure in one quick movement and go straight into a vowel.';
    consonant(a, place, 'Plosive', voiceless,
      'Air briefly builds up ' + where + '. A short burst marks the release.',
      [seals[place], 'Hold the air back for a moment with your vocal folds silent.', release],
      exampleA, ['stop', 'voiceless ' + place.toLowerCase() + ' stop']);
    consonant(b, place, 'Plosive', voiced,
      'The airflow stops ' + where + '. Voicing can be heard as a low buzz during the closure.',
      [seals[place], 'Let your vocal folds vibrate gently during the brief closure.', release],
      exampleB, ['stop', 'voiced ' + place.toLowerCase() + ' stop', ...(b === 'ɡ' ? ['g', 'script g'] : [])]);
  }

  stops('Bilabial', 'p', 'b', 'behind closed lips',
    ['English · the p in “spin”', 'Spanish · the p in “pan” (bread)'],
    ['English · the b in “rubber”', 'Spanish · the b after m in “también”']);
  stops('Alveolar', 't', 'd', 'at the ridge behind the upper teeth',
    'English · the t in “stay”', 'English · the d in “day”');
  stops('Retroflex', 'ʈ', 'ɖ', 'just behind the tooth ridge, under the turned-back tip of the tongue',
    'Hindi · ट at the start of “टोपी” (hat)', 'Hindi · ड at the start of “डाल” (branch)');
  stops('Palatal', 'c', 'ɟ', 'where the tongue meets the hard roof of the mouth',
    'Hungarian · ty in “tyúk” (hen)', 'Hungarian · gy in “gyár” (factory)');
  stops('Velar', 'k', 'ɡ', 'where the back of the tongue meets the soft palate',
    'English · the k in “skin”', 'English · the g in “again”');
  stops('Uvular', 'q', 'ɢ', 'at the rear edge of the soft palate',
    'Standard Arabic · ق in “قلب” (heart)', 'Iranian Persian · ق in “قلب” (heart) for many speakers');
  consonant('ʔ', 'Glottal', 'Plosive', voiceless,
    'The vocal folds touch briefly and interrupt the airflow. Your lips and tongue can stay in the same position.',
    ['Start a quiet vowel [a].', 'Pause in the middle, as in “uh-oh”. Let the vocal folds meet gently.', 'Start the vowel again. The brief catch between the two vowels is [ʔ].'],
    ['English · the break in “uh-oh”', 'Hawaiian · the ʻokina in “Hawaiʻi”'], ['glottal stop', 'hamza', 'okina']);

  function nasal(symbol, place, description, example, aliases = []) {
    consonant(symbol, place, 'Nasal', voiced, description,
      [seals[place], 'Lower the soft palate to let air pass through your nose.', 'Hum steadily. Maintain the tongue and lip positions until you release into a vowel.'],
      example, ['nasal stop', ...aliases]);
  }
  nasal('m', 'Bilabial', 'A closed-lip hum. The tongue can move freely while air flows through the nose.',
    'English · both consonants in “mum”');
  nasal('ɱ', 'Labiodental', 'The upper teeth meet the lower lip during a hum. This often happens when a nasal comes just before [f] or [v].',
    'English · a possible n in “info” in connected speech', ['m with hook']);
  nasal('n', 'Alveolar', 'The tongue blocks the mouth at the ridge behind the upper teeth. The voice continues through the nose.',
    'English · both consonants in “noon”');
  nasal('ɳ', 'Retroflex', 'The tongue tip bends up and back for this nasal. The closure is farther back than for [n].',
    'Tamil · ண் in “கண்” (eye)');
  nasal('ɲ', 'Palatal', 'A broad patch of the tongue touches the hard palate. The nasal and the palatal contact happen together.',
    ['Spanish · ñ in “niño”', 'Italian · gn in “bagno”'], ['enye', 'ñ', 'gn', 'ny']);
  nasal('ŋ', 'Velar', 'The back of the tongue makes the same seal as for [ɡ], while air continues through the nose.',
    'English · the last sound in “sing”', ['eng', 'engma', 'ng']);
  nasal('ɴ', 'Uvular', 'A nasal with a very far back closure near the uvula. Compare it with [ŋ] by moving the contact gradually backward.',
    'Peruvian Quechua · the nasal before q in “sunqu” (heart)');

  consonant('ʙ', 'Bilabial', 'Trill', voiced,
    'Air from the lungs sets both lips fluttering. A steady voice underneath gives the trill a low buzz.',
    ['Let your lips rest loosely against each other.', 'Blow a steady, gentle stream of air until the lips flutter.', 'Add voice while the lips keep vibrating, like a voiced “brrr”.'],
    'Titan · the trill in “mbrulei” (rat), sometimes preceded by a nasal', ['lip trill']);
  consonant('r', 'Alveolar', 'Trill', voiced,
    'A steady flow of air makes the tongue tip strike the ridge behind the teeth repeatedly.',
    ['Lift the tip toward the tooth ridge. Rest the sides of your tongue against the upper side teeth.', 'Keep the tip loose and let a steady breath set it fluttering.', 'Add voice and listen for several quick contacts.'],
    ['Spanish · rr in “perro” (dog)', 'Italian · rr in “carro” (cart)'], ['rolled r', 'trilled r']);
  consonant('ʀ', 'Uvular', 'Trill', voiced,
    'The uvula vibrates against the raised back of the tongue while the tongue tip stays still.',
    ['Keep your tongue tip near the lower teeth.', 'Bring the back of the tongue close to the uvula, leaving a small gap.', 'Let voiced air pass through the gap until you hear a gentle flutter.'],
    'French · a trilled pronunciation of the r in “rue” (street) for some speakers', ['uvular r']);

  consonant('ⱱ', 'Labiodental', 'Tap or flap', voiced,
    'The lower lip moves quickly out past the upper incisors, striking them once on the way.',
    ['Tuck your lower lip just behind the upper front teeth.', 'Start voicing on a vowel.', 'Flick the lip forward past the teeth once and continue into a second vowel.'],
    'Mono · the flap in [àⱱ̟étòrò], a word for a trap component', ['labiodental tap'], 'Voiced labiodental flap');
  consonant('ɾ', 'Alveolar', 'Tap or flap', voiced,
    'The tongue touches the tooth ridge only once. You hear a brief interruption between the surrounding sounds.',
    ['Say two short vowels with continuous voice.', 'On the way between them, flick your tongue tip up to the ridge behind the upper teeth.', 'Let it fall away immediately after one contact.'],
    ['Spanish · r in “pero” (but)', 'North American English · a common t in “city”'], ['flapped t', 'alveolar flap', 'single r'], 'Voiced alveolar tap');
  consonant('ɽ', 'Retroflex', 'Tap or flap', voiced,
    'The tongue starts curled back and brushes the roof of the mouth once as it swings forward.',
    ['Turn your tongue tip back toward the hard palate.', 'Begin a vowel and swing the tip forward across the back of the tooth ridge.', 'Let the tongue return to its usual position, keeping the voice on.'],
    'Hindi · ड़ in “बड़ा” (big)', ['retroflex tap'], 'Voiced retroflex flap');

  function fricatives(place, a, b, shape, air, textA, textB, exampleA, exampleB, aliasesA = [], aliasesB = [], manner = 'Fricative') {
    consonant(a, place, manner, voiceless, textA,
      [shape, air, 'Keep your vocal folds quiet. Listen for continuous friction.'],
      exampleA, aliasesA);
    consonant(b, place, manner, voiced, textB,
      [shape, air, 'Add a steady buzz of voice while maintaining the same narrow gap.'],
      exampleB, aliasesB);
  }

  fricatives('Bilabial', 'ɸ', 'β',
    'Bring both lips very close together. Keep the teeth clear of your lower lip.',
    'Let air escape between the lips in a soft, steady stream.',
    'A soft blowing sound with friction at the lips. The gap between them stays open throughout.',
    'Air rubs between the lips over a low buzz. A slightly wider opening gives the approximant [β̞].',
    'Japanese · f in “ふね” (boat)', 'Ewe · the middle consonant of [ɛ̀βɛ̀], the name of the language',
    ['phi', 'bilabial f'], ['beta', 'bilabial v']);
  fricatives('Labiodental', 'f', 'v',
    'Rest your top front teeth on the inside edge of the lower lip.',
    'Blow gently through the narrow space between lip and teeth.',
    'Air brushes past the lower lip and upper teeth to create a soft, even hiss.',
    'The lower lip and upper teeth provide friction while the voice vibrates underneath.',
    'English · the first sound of “fine”', 'English · the first sound of “vine”');
  fricatives('Dental', 'θ', 'ð',
    'Touch the backs or lower edges of your upper front teeth lightly with your tongue tip.',
    'Let air pass through a thin opening between your tongue and teeth.',
    'The quiet, airy th sound. Friction forms where the tongue comes close to the front teeth.',
    'The buzzing th sound. The tongue stays close to the upper teeth while air escapes.',
    ['English · th in “thin”', 'European Spanish · z in “zapato” in accents with distinción'],
    ['English · th in “then”', 'Greek · δ in “δώρο” (gift)'],
    ['theta', 'voiceless th', 'interdental'], ['eth', 'voiced th', 'interdental']);
  fricatives('Alveolar', 's', 'z',
    'Bring the tongue blade close to the ridge behind your upper teeth.',
    'Make a shallow groove down the middle of your tongue to aim air toward the front teeth.',
    'A concentrated jet of air hits the teeth and makes a sharp, high hiss called a sibilant.',
    'This sibilant combines a high hiss at the teeth with a lower buzz from the vocal folds.',
    'English · the first sound of “sip”', 'English · the first sound of “zip”',
    ['sibilant'], ['sibilant']);
  fricatives('Postalveolar', 'ʃ', 'ʒ',
    'Raise the broad part of your tongue just behind the tooth ridge. Round your lips slightly.',
    'Channel the air down the middle of the tongue toward the front teeth.',
    'A hushing sibilant. Moving the constriction back from [s] gives the air a larger space in front of the tongue.',
    'The voiced counterpart of [ʃ]. A low vibration accompanies the broad hushing sound.',
    ['English · sh in “ship”', 'French · ch in “chat” (cat)'],
    ['English · s in “vision”', 'French · j in “jour” (day)'],
    ['esh', 'sh', 'sibilant', 'palato-alveolar'], ['ezh', 'zh', 'sibilant', 'palato-alveolar']);
  fricatives('Retroflex', 'ʂ', 'ʐ',
    'Draw your tongue tip back and lift it slightly toward the area behind the tooth ridge.',
    'Leave a narrow gap above the tip and let the air hiss through it.',
    'A sibilant with a retracted tongue. The tongue tip can turn upward, with some space underneath.',
    'The voiced partner of [ʂ]. The tip or blade of the retracted tongue shapes a low-pitched hiss.',
    'Polish · sz in “szum” (rustle)', 'Polish · ż in “żaba” (frog)',
    ['sibilant', 'retroflex sh'], ['sibilant', 'retroflex zh']);
  fricatives('Palatal', 'ç', 'ʝ',
    'Rest the tongue tip behind the lower teeth. Lift the front of the tongue body close to the hard palate.',
    'Send air through the narrow channel between tongue and palate. Keep your lips relaxed.',
    'The roof of the mouth and the high front of the tongue create a soft, diffuse hiss.',
    'Bring the tongue a little closer to the palate than for [j] and you get this gently buzzing friction.',
    'German · ch in “ich” (I)', 'Modern Greek · γ in “γεια” (hello)',
    ['ich-laut', 'c cedilla'], ['curly tail j']);
  fricatives('Velar', 'x', 'ɣ',
    'Set up a [k] at the soft palate, then lower the back of your tongue a little.',
    'Hold that gap open as the breath passes over the back of your tongue.',
    'A sustained, rough sound from a narrow opening at the soft palate. The letter x here represents a single sound.',
    'A voiced, gently rasping sound made near the soft palate. Opening the gap farther can turn it into [ɰ].',
    ['Scottish English · ch in “loch”', 'German · ch in “Bach” (stream), for many speakers'],
    'Modern Greek · γ in “γάλα” (milk)', ['ach-laut', 'kh'], ['gamma', 'gh']);
  fricatives('Uvular', 'χ', 'ʁ',
    'Lift the very back of the tongue toward the uvula, a little farther back than for [x].',
    'Let air pass through that narrow space in a steady stream. Keep the tongue tip relaxed.',
    'Air passes near the uvula to make a deep rasp. The constriction sits farther back than for [x].',
    'A uvular r with audible friction. Speakers may also use a smoother approximant or a trill for this r.',
    'Modern Hebrew · a common pronunciation of ח in “חם” (hot)',
    'French · a common r in “Paris”', ['chi', 'kh'], ['uvular r', 'French r']);
  fricatives('Pharyngeal', 'ħ', 'ʕ',
    'Start with an open [a] position and keep the lips and tongue tip relaxed.',
    'Gently retract the root of the tongue so the passage in the throat narrows. Use very little effort.',
    'A deep, breathy friction sound. The narrowing is in the pharynx, below the uvula.',
    'A resonant sound with a narrowing deep in the throat. It can have very little audible friction and approach an approximant.',
    'Arabic · ح in “حبّ” (love)', 'Arabic · ع in “عين” (eye)',
    ['h bar', 'ح'], ['ayn', 'ain', 'ع', 'pharyngeal approximant']);
  consonant('h', 'Glottal', 'Fricative', voiceless,
    'A rush of unvoiced breath. The mouth often takes the shape of the vowel that comes next.',
    ['Shape a vowel such as [a].', 'Breathe out gently with the vocal folds apart.', 'Start voicing the vowel without changing the position of the tongue.'],
    'English · h in “hat”');
  consonant('ɦ', 'Glottal', 'Fricative', voiced,
    'Breath and voice overlap. This sound often resembles a brief stretch of breathy vowel.',
    ['Start a comfortable vowel.', 'Let extra breath pass while the vocal folds keep vibrating lightly.', 'Return to an ordinary clear vowel. Listen for the breathy portion in the middle.'],
    'Czech · h in “hora” (mountain)', ['breathy h', 'voiced h']);

  fricatives('Alveolar', 'ɬ', 'ɮ',
    'Put your tongue tip in the position for [l], against the ridge behind your top teeth.',
    'Bring the sides close to the upper molars so air hisses through the small gaps on one or both sides.',
    'The tongue blocks the center of the mouth and sends air hissing past the sides. This is the Welsh ll sound.',
    'The center of the mouth stays closed while voiced air creates a buzz along the edges of the tongue.',
    'Welsh · ll at the start of “llaw” (hand)', 'Zulu · dl in “ukudla” (food)',
    ['belted l', 'Welsh ll'], ['lezh', 'l ezh'], 'Lateral fricative');

  function glide(symbol, place, description, shape, cue, example, aliases) {
    consonant(symbol, place, 'Approximant', voiced, description,
      [shape, 'Keep the passage wide enough for the voice to sound smooth, with very little friction.', cue],
      example, aliases);
  }
  glide('ʋ', 'Labiodental',
    'The lower lip approaches the upper teeth. The wider opening gives this sound less friction than [v].',
    'Set your mouth for [v], then move the lower lip a little away from the teeth.',
    'Glide into [a], keeping the lower lip loose.',
    'Hindi · a common sound of व in “वह” (he, she, that)', ['v with hook']);
  glide('ɹ', 'Alveolar',
    'A smooth r sound with a central opening near the tooth ridge. English r can also involve a bunched or curled tongue.',
    'Lift the tip of your tongue close to the ridge behind your upper teeth, leaving a small space.',
    'Move into a vowel, keeping the tongue tip clear of the ridge.',
    'English · a common r at the start of “red”', ['English r', 'turned r']);
  glide('ɻ', 'Retroflex',
    'The tongue tip points up and back, leaving a small cavity underneath. This gives the sound a distinct r quality.',
    'Curl the tongue tip back slightly toward the hard palate and hold it just short of contact.',
    'Lower the tip gradually as you enter the next vowel.',
    'American English · some speakers use this r in “right”', ['retroflex r']);
  glide('j', 'Palatal',
    'A very short, smooth movement from the position of [i] into a nearby vowel. English often spells this sound with y.',
    'Begin in the position for [i], with the tongue high and forward and the lips spread.',
    'Move straight into [a] in one syllable, as in “yah”.',
    'English · y at the start of “yes”', ['yod', 'jod', 'y sound', 'semivowel', 'glide']);
  glide('ɰ', 'Velar',
    'A glide with the tongue high at the back of the mouth. The lips stay unrounded, giving it a different quality from [w].',
    'Raise the back of your tongue toward the soft palate as for [ɯ]. Relax the lips.',
    'Move into an open vowel in one smooth gesture.',
    'Korean · the glide in 의 when pronounced [ɰi]', ['unrounded w', 'semivowel', 'glide']);

  function lateral(symbol, place, description, example, aliases) {
    consonant(symbol, place, 'Lateral approximant', voiced, description,
      [seals[place], 'Keep at least one side of the tongue low enough to let air escape beside it.', 'Add voice and hold a clear tone. Widen the side opening if you hear a hiss.'],
      example, aliases);
  }
  lateral('l', 'Alveolar', 'A smooth l sound. The tongue tip blocks the center and air flows around one or both edges.',
    'English · the first l in “lily” for speakers with a clear l', ['clear l', 'light l']);
  lateral('ɭ', 'Retroflex', 'An l sound formed with the tongue tip drawn up and back. Compare [l] by moving the tip forward again.',
    'Tamil · ள in “பள்ளி” (school)', ['retroflex l']);
  lateral('ʎ', 'Palatal', 'The broad front of the tongue meets the hard palate and the voice flows around the edges.',
    ['Italian · gli in “figlio” (son)', 'Portuguese · lh in “filho” (son)'], ['palatal l', 'turned y']);
  lateral('ʟ', 'Velar', 'The back of the tongue makes the central closure against the soft palate. The tip can stay down throughout.',
    'Melpa · the middle consonant in [pɑʟɑ] (fence)', ['velar l', 'small capital l']);

  // Click letters identify the front closure. Voice and nasal accompaniment
  // are independent, so the bare letter has no fixed voice field.
  function click(symbol, place, name, description, start, release, example, aliases = []) {
    consonant(symbol, place, 'Click', null, description,
      [start, 'Keep both seals in place and lower the middle of the tongue slightly to create suction.', release],
      example, ['non-pulmonic', 'lingual ingressive', 'velaric ingressive', ...aliases], name);
  }
  click('ʘ', 'Bilabial', 'Bilabial click',
    'A light lip smack. The lips form the front seal and the back of the tongue forms a second seal inside the mouth.',
    'Close your lips gently without puckering. Lift the tongue back as for [k].',
    'Part the lips while the back of the tongue stays up, then release the tongue.',
    'Taa (ǃXóõ) · [ʘàa] refers to the young of animals.');
  click('ǀ', 'Dental', 'Dental click',
    'A short “tsk” sound made by drawing air in at the upper teeth.',
    'Set the tongue blade against the backs of the top teeth. Seal the back of the mouth as for [k].',
    'Peel the front edge of the tongue down from the teeth, then lower the back.',
    'Xhosa · the letter c in “ukuceba” (to plan)', ['tsk', 'tut', 'ʇ']);
  click('ǃ', 'Alveolar', 'Alveolar click',
    'A sharp central pop. The front closure can sit on or just behind the tooth ridge.',
    'Put the tip of your tongue against the ridge behind the upper teeth and raise the back as for [k].',
    'Snap the tongue tip downward, releasing the front seal first.',
    'Taa (ǃXóõ) · [ǃáa] means “rain”.', ['postalveolar click', 'ʗ']);
  click('ǂ', 'Palatoalveolar', 'Palatoalveolar click',
    'A crisp, flat click made with a broad area of the tongue touching the palate.',
    'Lay the tongue blade flat behind the tooth ridge, extending onto the hard palate. Make a second closure at the soft palate.',
    'Pull the blade straight down from the palate and follow with the back closure.',
    'Taa (ǃXóõ) · [ǂâã] means “bone”.', ['palatal click', 'palato-alveolar click']);
  click('ǁ', 'Alveolar', 'Alveolar lateral click',
    'The incoming air enters beside the tongue. This produces the familiar sound used to urge a horse on.',
    'Hold your tongue tip firmly against the upper tooth ridge, seal the sides and lift the tongue back as for [k].',
    'Drop one side of the tongue away from the molars. Keep the tip up until after the click.',
    'Xhosa · the x in “isiXhosa”, with an aspirated release', ['lateral click', 'ʖ']);

  function implosive(symbol, place, equivalent, example, aliases = []) {
    consonant(symbol, place, 'Implosive', voiced,
      'This stop shares its mouth position with [' + equivalent + ']. The larynx moves down during the closure, making more room for air and helping the voice continue.',
      [seals[place], 'Begin voicing softly. Let the larynx lower a little while the seal holds.', 'Release the contact into a vowel in one smooth movement. Keep the breath gentle.'],
      example, ['non-pulmonic', 'glottalic ingressive', ...aliases]);
  }
  implosive('ɓ', 'Bilabial', 'b', 'Sindhi · [ɓəni] means “field”.');
  implosive('ɗ', 'Alveolar', 'd', 'Hausa · ɗ at the start of “ɗaya” (one)', ['dental implosive']);
  implosive('ʄ', 'Palatal', 'ɟ', 'Sindhi · the first consonant in “ڄِڀَ” (tongue)');
  implosive('ɠ', 'Velar', 'ɡ', 'Sindhi · [ɠənʊ] means “handle”.');
  implosive('ʛ', 'Uvular', 'ɢ', 'Konso · the middle stop in [poʛoːta] (lower jaw)');

  function ejective(base, place, example) {
    const symbol = base + 'ʼ';
    consonant(symbol, place, 'Ejective', voiceless,
      'The tongue or lips form the seal for [' + base + ']. Raising the closed larynx compresses the air behind this seal, giving the release a distinct pop.',
      [seals[place], 'Make the gentle catch of [ʔ] and let the larynx rise slightly. Keep the voice off.', 'Release the mouth closure first. Open the glottis just afterward to begin a vowel.'],
      example, ['non-pulmonic', 'glottalic egressive', 'ejective plosive', base + "'", base + '’'], place + ' ejective plosive');
  }
  ejective('p', 'Bilabial', 'Georgian · პ in “პური” (bread)');
  ejective('t', 'Alveolar', 'Georgian · ტ in “ტბა” (lake)');
  ejective('k', 'Velar', 'Georgian · კ in “კარი” (door)');
  consonant('sʼ', 'Alveolar', 'Ejective fricative', voiceless,
    'A brief [s] powered by air compressed above the closed vocal folds. The limited air supply makes the hiss short.',
    ['Prepare the tongue groove of [s].', 'Close the glottis gently as for [ʔ] and let the larynx rise a little.', 'Let the trapped air escape through the groove as a short hiss, then relax the glottis.'],
    'Tlingit · the initial sʼ in “sʼeek” (black bear)', ['non-pulmonic', 'glottalic egressive', "s'", 's’'], 'Alveolar ejective fricative');

  consonant('ʍ', 'Labial-velar', 'Fricative', voiceless,
    'A breathy, voiceless w sound. Some English speakers distinguish “which” and “witch” by using [ʍ] for the first word.',
    ['Round the lips as for [w].', 'Lift the back of your tongue close to the soft palate.', 'Send a soft stream of voiceless air through this shape and begin voicing on the vowel.'],
    'Scottish English · wh in “when” for speakers who distinguish wh from w', ['voiceless w', 'wh', 'hw', 'voiceless labiovelar approximant']);
  glide('w', 'Labial-velar',
    'A glide made with two coordinated gestures. The lips round and the back of the tongue rises, as for [u].',
    'Round your lips and raise the back of your tongue toward the soft palate.',
    'Open into [a] and unround your lips in the same movement.',
    'English · w in “west”', ['labiovelar', 'semivowel', 'glide']);
  glide('ɥ', 'Labial-palatal',
    'The tongue takes the position of [j] while the lips round. This is the glide corresponding to the vowel [y].',
    'Lift the front of the tongue close to the hard palate as for [i], then round the lips.',
    'Glide straight into [i], spreading the lips as you go.',
    'French · u in “huit” (eight)', ['labiopalatal', 'semivowel', 'glide']);
  consonant('ʜ', 'Epiglottal', 'Fricative', voiceless,
    'This deep friction can include a flutter of tissue just above the vocal folds, near the epiglottis.',
    ['Begin with a soft voiceless [ħ].', 'Keep the mouth open and allow a brief, gentle narrowing low in the throat.', 'Listen for a rough flutter over the escaping air. Keep the effort light and stop if it feels uncomfortable.'],
    'Aghul · the final sound of [mɛʜ] (whey)', ['epiglottal trill', 'aryepiglottic']);
  consonant('ʢ', 'Epiglottal', 'Fricative', voiced,
    'A deep, voiced constriction around the entrance to the larynx. A separate flutter may accompany the low buzz of the voice.',
    ['Start from a gentle voiced [ʕ].', 'Keep the tongue tip relaxed and let the narrowing sit low in the throat.', 'Let the voice continue through the brief rough sound. Avoid any strain.'],
    'Aghul (Richa dialect) · the first sound of [ʢakʷ] (light)', ['epiglottal trill', 'aryepiglottic']);
  consonant('ʡ', 'Epiglottal', 'Plosive', voiceless,
    'A brief closure at the entrance to the larynx, just above the vocal folds. The closure for [ʔ] is at the folds themselves.',
    ['Begin a relaxed open vowel.', 'Let the base of the tongue retract gently as the entrance to the larynx closes for an instant.', 'Release straight into the vowel. Keep the gesture small and comfortable.'],
    'Archi · the first sound of [ʡarz] (complaint)', ['epiglottal stop', 'aryepiglottic']);
  fricatives('Alveolo-palatal', 'ɕ', 'ʑ',
    'Keep the tongue tip down behind the lower teeth. Raise the blade behind the upper tooth ridge and arch the front toward the palate.',
    'Leave a narrow channel for a soft, high hiss over the tongue.',
    'A bright hushing sound. A larger area of the tongue rises toward the hard palate than for [ʃ].',
    'A high, soft sibilant with voice. The tongue blade and the front of the tongue body rise together.',
    ['Polish · ś in “świt” (dawn)', 'Mandarin · x in pinyin “xī” (west)'],
    'Polish · ź in “źle” (badly)',
    ['sibilant', 'alveolopalatal'], ['sibilant', 'alveolopalatal']);
  consonant('ɺ', 'Alveolar', 'Lateral flap', voiced,
    'A single touch at the tooth ridge, like [ɾ], with a little space for air along one or both sides of the tongue.',
    ['Start a vowel and relax one edge of your tongue.', 'Flick the tip up to the ridge for a single brief contact, keeping the side gap open.', 'Continue into a second vowel without interrupting your voice.'],
    'Japanese · a possible realization of the r in “sora” (sky)', ['lateral tap']);
  consonant('ɧ', 'Postalveolar-velar', 'Fricative', voiceless,
    'The IPA chart describes [ʃ] and [x] together. Swedish sj varies widely, and speakers can use different tongue and lip positions.',
    ['Start a quiet [ʃ] with slight lip rounding.', 'Lift the back of the tongue toward the soft palate to add an [x]-like quality.', 'Blend both gestures into one continuous voiceless sound. Compare it with a recording from the dialect you are studying.'],
    'Swedish · sj in “sju” (seven), in many central and southern varieties', ['sj sound', 'simultaneous ʃ and x', 'Swedish sj']);

  const heights = {
    'Close': 'Keep the tongue high and the jaw nearly closed. Leave enough room to avoid friction.',
    'Near-close': 'Start with the tongue high, then lower it just a little and let the jaw relax.',
    'Close-mid': 'Hold the tongue about a third of the way down from its highest vowel position.',
    'Mid': 'Let the tongue rest about halfway between its highest and lowest vowel positions.',
    'Open-mid': 'Open the jaw until the tongue sits below mid height, about two thirds of the way down.',
    'Near-open': 'Let the jaw hang almost fully open, with the tongue a little above its lowest position.',
    'Open': 'Open the jaw comfortably and keep the tongue low.'
  };
  const positions = {
    'Front': 'Bring the body of the tongue forward.',
    'Near-front': 'Keep the tongue toward the front, just a little closer to the center than for [i].',
    'Central': 'Center the tongue body between the front and back of the mouth.',
    'Near-back': 'Keep the tongue toward the back, slightly more central than for [u].',
    'Back': 'Draw the body of the tongue toward the back of the mouth.'
  };
  const lips = {
    'Unrounded': 'Keep the lips unrounded.',
    'Rounded': 'Round the lips gently.',
    'Variable': 'Begin with a neutral lip position.'
  };
  function vowel(symbol, height, backness, rounding, description, cue, example, aliases = [], name) {
    const label = name || [height, backness.toLowerCase(), rounding === 'Variable' ? '' : rounding.toLowerCase(), 'vowel'].filter(Boolean).join(' ');
    const altHeight = height.toLowerCase().replace('close', 'high').replace('open', 'low');
    if (altHeight !== height.toLowerCase()) aliases.push(altHeight + ' ' + backness.toLowerCase());
    add(symbol, label, 'Vowel', { height, backness, rounding }, description,
      [heights[height], positions[backness] + ' ' + lips[rounding], cue], example, aliases);
  }

  vowel('i', 'Close', 'Front', 'Unrounded',
    'The high front corner of the vowel chart. The tongue approaches the hard palate and the lips can spread into a slight smile.',
    'Sustain a clear “ee” sound. Keep its quality steady from beginning to end.',
    ['Spanish · i in “sí” (yes)', 'French · i in “lit” (bed)'], ['ee', 'cardinal vowel 1']);
  vowel('y', 'Close', 'Front', 'Rounded',
    'This vowel combines the tongue position of [i] with the rounded lips of [u].',
    'Hold [i] and slowly round your lips. Check that the tongue stays forward as the sound changes.',
    ['French · u in “tu” (you)', 'German · ü in “Tür” (door)'], ['ü', 'cardinal vowel 9']);
  vowel('ɨ', 'Close', 'Central', 'Unrounded',
    'The tongue is high, midway between [i] and [ɯ]. This vowel is often called barred i.',
    'Say [i], move your tongue back to the center and hold the new sound without rounding your lips.',
    'Romanian · â in “mână” (hand)', ['barred i', 'i with stroke', 'cardinal vowel 17']);
  vowel('ʉ', 'Close', 'Central', 'Rounded',
    'A rounded high vowel with the tongue farther forward than for [u] and farther back than for [y].',
    'Move slowly from [u] to [y] and stop midway. Maintain a steady voice.',
    'Swedish · a long version of the vowel in “hus” (house), with characteristic lip compression',
    ['barred u', 'u with stroke', 'cardinal vowel 18']);
  vowel('ɯ', 'Close', 'Back', 'Unrounded',
    'The tongue takes the high back position of [u] while the lips stay flat or gently spread.',
    'Hold [u] while relaxing your lips out of their rounded position. Keep the back of the tongue high.',
    ['Turkish · ı in “kız” (girl)', 'Korean · ㅡ in “그”'], ['turned m', 'dotless i', 'cardinal vowel 16']);
  vowel('u', 'Close', 'Back', 'Rounded',
    'The high back corner of the vowel chart. Lip rounding and a raised tongue back give this vowel its low, resonant quality.',
    'Sustain an “oo” sound. Keep the lips rounded and the tongue still throughout.',
    ['Spanish · u in “luna” (moon)', 'French · ou in “tout” (all)'], ['oo', 'cardinal vowel 8']);
  vowel('ɪ', 'Near-close', 'Near-front', 'Unrounded',
    'A short step down and toward the center from [i]. Many English speakers use this vowel in “kit”.',
    'Alternate [i] and [ɪ] slowly. Listen for a change in vowel quality even if you hold them equally long.',
    ['English · i in “sit”', 'German · i in “mit” (with)'], ['small capital i', 'kit vowel', 'near-high front']);
  vowel('ʏ', 'Near-close', 'Near-front', 'Rounded',
    'The tongue sits a little lower and farther back than for [y]. It is the rounded partner of [ɪ].',
    'Begin with [ɪ] and add soft lip rounding while keeping the tongue still.',
    'German · ü in “fünf” (five)', ['small capital y', 'near-high front']);
  vowel('ʊ', 'Near-close', 'Near-back', 'Rounded',
    'A rounded vowel slightly lower and more central than [u]. It is often heard in the English word “foot”.',
    'Start from [u] and relax the tongue slightly down and forward. Keep some rounding as you hold the vowel.',
    ['English · oo in “good”', 'German · u in “Mutter” (mother)'], ['upsilon', 'foot vowel', 'near-high back']);
  vowel('e', 'Close-mid', 'Front', 'Unrounded',
    'A front vowel one step below [i]. The IPA letter e denotes a steady sound, even where an English spelling suggests a glide.',
    'Start at [i], lower the tongue a little and sustain the new vowel without drifting up again.',
    ['French · é in “été” (summer)', 'Italian · e in “sera” (evening)'], ['cardinal vowel 2']);
  vowel('ø', 'Close-mid', 'Front', 'Rounded',
    'The rounded counterpart of [e]. Its tongue position falls between those of [y] and [œ].',
    'While holding [e], round the lips as for [o]. Keep the tongue forward and steady.',
    ['French · eu in “deux” (two)', 'German · ö in “schön” (beautiful)'], ['o slash', 'slashed o', 'ö', 'cardinal vowel 10']);
  vowel('ɘ', 'Close-mid', 'Central', 'Unrounded',
    'A central vowel slightly higher than schwa [ə]. Its symbol is a reversed e.',
    'Begin at [ə]. Lift the middle of your tongue a small amount without moving forward or back.',
    'New Zealand English · the vowel in “bit” for some speakers', ['reversed e', 'upper mid central']);
  vowel('ɵ', 'Close-mid', 'Central', 'Rounded',
    'The rounded partner of [ɘ]. Its letter has a horizontal line through the center.',
    'Start from [o], then slide the tongue forward to the center while holding its height steady.',
    'Dutch · the vowel in “hut” (hut)', ['barred o', 'o with stroke']);
  vowel('ɤ', 'Close-mid', 'Back', 'Unrounded',
    'This vowel has the tongue height of [o] with relaxed, unrounded lips. Its symbol is sometimes called ram’s horns.',
    'Hold [o] while spreading your lips slightly. Keep the tongue in its back position.',
    'Mandarin · the vowel in pinyin “è” (hungry), often with a short glide', ['rams horns', "ram's horns", 'cardinal vowel 15']);
  vowel('o', 'Close-mid', 'Back', 'Rounded',
    'A rounded back vowel one step below [u]. Its quality stays steady throughout.',
    'Start with [u] and let the jaw open a little. Hold this new vowel without sliding back to [u].',
    ['French · eau in “beau” (beautiful)', 'Italian · o in “dove” (where)'], ['cardinal vowel 7']);
  vowel('ə', 'Mid', 'Central', 'Variable',
    'Schwa lies at the center of the vowel chart. It is common in unstressed syllables in English and can also be stressed in other languages.',
    'Say the first syllable of “about” gently, then hold just its vowel with an easy, steady voice.',
    ['English · the initial a in “about”', 'English · the final a in “sofa”'], ['schwa', 'reduced vowel', 'mid central unrounded']);
  vowel('ɛ', 'Open-mid', 'Front', 'Unrounded',
    'A front vowel with more jaw opening than [e]. Many English accents have a similar sound in “dress”.',
    'Start from [e] and lower the tongue toward [a]. Stop before reaching [æ].',
    ['French · è in “père” (father)', 'English · e in “bed” for many speakers'], ['epsilon', 'open e', 'dress vowel', 'cardinal vowel 3']);
  vowel('œ', 'Open-mid', 'Front', 'Rounded',
    'A rounded front vowel, lower than [ø]. The two letters in the ligature stand for one vowel quality.',
    'Hold [ɛ] and round your lips without drawing back the tongue.',
    'French · eu in “neuf” (nine)', ['oe', 'oe ligature', 'cardinal vowel 11']);
  vowel('ɜ', 'Open-mid', 'Central', 'Unrounded',
    'A central vowel below [ə]. It is often used as the reference symbol for the vowel in British English “nurse”.',
    'Start with a neutral [ə], lower your jaw a little and hold the resulting sound without adding r coloring.',
    'Southern British English · a long vowel often transcribed [ɜː] in “bird”', ['reversed open e', 'nurse vowel']);
  vowel('ɞ', 'Open-mid', 'Central', 'Rounded',
    'The rounded partner of [ɜ], centrally placed between [œ] and [ɔ].',
    'Move from [ɔ] toward [œ] at a steady height. Hold the middle position with rounded lips.',
    'Afrikaans · one pronunciation of u in “lug” (air)', ['closed reversed open e']);
  vowel('ʌ', 'Open-mid', 'Back', 'Unrounded',
    'An unrounded back vowel. The same symbol is widely used for the English STRUT vowel, which is more central in many accents.',
    'Hold [ɔ], then relax the lip rounding while keeping your tongue back.',
    'English · u in “cup” is commonly written with this symbol in broad transcription.',
    ['turned v', 'wedge', 'caret', 'strut vowel', 'cardinal vowel 14']);
  vowel('ɔ', 'Open-mid', 'Back', 'Rounded',
    'The tongue sits lower than for [o]. The lips still round, though the opening between them is wider.',
    'Sustain [o] and open your jaw one step farther. Keep a round opening between the lips.',
    ['French · o in “porte” (door)', 'Italian · the first o in “cosa” (thing) in standard pronunciation'],
    ['open o', 'thought vowel', 'cardinal vowel 6']);
  vowel('æ', 'Near-open', 'Front', 'Unrounded',
    'This low front vowel sits between [ɛ] and [a]. Its letter is called ash.',
    'Begin at [ɛ] and drop the jaw a little farther. Keep the front of the tongue slightly raised.',
    ['English · a in “cat” in many North American accents', 'Finnish · ä in “pää” (head), held long'],
    ['ash', 'ae', 'trap vowel']);
  vowel('ɐ', 'Near-open', 'Central', 'Variable',
    'A low, central vowel, slightly higher than a fully open [ä]. Its exact lip shape can vary.',
    'Begin with a relaxed open vowel, bring the tongue to the center and raise it just a little.',
    'German · the ending -er in “besser” (better) for many speakers',
    ['turned a', 'near-open central unrounded']);
  vowel('a', 'Open', 'Front', 'Unrounded',
    'The low front reference vowel. In broad transcriptions the same letter often represents a more central quality.',
    'Move down from [æ] until the tongue lies as low as is comfortable. Keep the vowel bright and steady.',
    'French · a in “patte” (paw) for speakers with a front a', ['cardinal vowel 4']);
  vowel('ɶ', 'Open', 'Front', 'Rounded',
    'The rounded partner of [a]. This is a reference point on the vowel chart, seldom needed in broad transcriptions.',
    'Hold [a] and bring the corners of your lips toward each other while keeping the jaw open.',
    'Stockholm Swedish · the long ö in “öra” (ear) can approach this sound, usually with a slightly higher tongue.', ['small capital oe', 'cardinal vowel 12']);
  vowel('ɑ', 'Open', 'Back', 'Unrounded',
    'An open vowel with the tongue low and back. It is often associated with the “ah” sound.',
    'Hold a low [a] and draw your tongue backward as far as feels comfortable, keeping the lips relaxed.',
    ['American English · a in “father” in many accents', 'Finnish · a in “talo” (house)'],
    ['alpha', 'script a', 'palm vowel', 'cardinal vowel 5']);
  vowel('ɒ', 'Open', 'Back', 'Rounded',
    'A rounded version of [ɑ]. The mouth remains open and the lips form a broad circle.',
    'Begin with [ɑ] and add gentle rounding without raising your jaw or tongue.',
    'Traditional Southern British English · o in “lot”', ['turned alpha', 'lot vowel', 'cardinal vowel 13']);

  // Additional transcriptions formed with the chart's tie bar and diacritics.
  function affricate(symbol, place, voice, closure, release, example, aliases = [], manner = 'Affricate') {
    const [start, end] = symbol.split('͡');
    const voicedRelease = voice === voiced
      ? 'Keep the voice on as the closure turns into friction. Make a single continuous gesture.'
      : 'Keep your vocal folds quiet. Join the closure and friction in one gesture with no vowel in between.';
    consonant(symbol, place, manner, voice,
      'The closure of [' + start + '] opens directly into the friction of [' + end + ']. The tie bar shows that both phases belong to one consonant.',
      [closure, release, voicedRelease], example,
      [start + end, start + '͜' + end, ...aliases]);
  }
  const postalveolar = 'Place the tongue blade against the roof of the mouth just behind the tooth ridge.';
  const alveolopalatal = 'Keep the tip behind the lower teeth. Close the tongue blade against the back of the tooth ridge and arch the tongue toward the hard palate.';
  const sideRelease = 'Keep the tip in place and lower one edge of the tongue slightly, letting the air hiss along the side.';
  affricate('t͡s', 'Alveolar', voiceless, seals.Alveolar,
    'Lower the middle of your tongue just enough to let a sharp [s] escape.',
    'German · z in “Zeit” (time)', ['ʦ', 'sibilant']);
  affricate('d͡z', 'Alveolar', voiced, seals.Alveolar,
    'Let the closure open just enough for a buzzing [z].',
    'Italian · z in “zero” (zero)', ['ʣ', 'sibilant']);
  affricate('t͡ʃ', 'Postalveolar', voiceless, postalveolar,
    'Open a small gap and let air escape as a hushing [ʃ].',
    'English · ch in “chair”', ['ʧ', 'ch', 'tsh', 'palato-alveolar', 'sibilant']);
  affricate('d͡ʒ', 'Postalveolar', voiced, postalveolar,
    'Open a small gap and let the sound of [ʒ] follow the closure.',
    'English · j in “jump”', ['ʤ', 'dzh', 'palato-alveolar', 'sibilant']);
  affricate('ʈ͡ʂ', 'Retroflex', voiceless, seals.Retroflex,
    'Release into [ʂ] while keeping the tongue tip drawn back.',
    'Mandarin · zh in pinyin “zhōng” (middle)', ['tʂ', 't͡ʂ', 'sibilant']);
  affricate('ɖ͡ʐ', 'Retroflex', voiced, seals.Retroflex,
    'Release the closure into a short [ʐ], keeping the tip drawn back.',
    'Polish · dż in “dżem” (jam)', ['dʐ', 'd͡ʐ', 'sibilant']);
  affricate('t͡ɕ', 'Alveolo-palatal', voiceless, alveolopalatal,
    'Open a small gap to release the air as [ɕ], keeping the tongue arched.',
    'Mandarin · j in pinyin “jī” (chicken)', ['ʨ', 'alveolopalatal', 'sibilant']);
  affricate('d͡ʑ', 'Alveolo-palatal', voiced, alveolopalatal,
    'Continue into [ʑ] as the tongue blade drops very slightly.',
    'Polish · dź in “dźwięk” (sound)', ['ʥ', 'alveolopalatal', 'sibilant']);
  affricate('t͡ɬ', 'Alveolar', voiceless, seals.Alveolar, sideRelease,
    'Classical Nahuatl · tl at the end of “ātl” (water)', ['tl'], 'Lateral affricate');
  affricate('d͡ɮ', 'Alveolar', voiced, seals.Alveolar, sideRelease,
    'Xhosa · a breathy realization of dl after n in “indlovu” (elephant)', ['dl'], 'Lateral affricate');
  affricate('p͡f', 'Labiodental', voiceless, seals.Bilabial,
    'Open the lips directly into [f]. Bring the lower lip against the top teeth as the lips part.',
    'German · pf at the start of “Pferd” (horse)', ['labial-labiodental']);
  affricate('k͡x', 'Velar', voiceless, seals.Velar,
    'Lower the back of the tongue slightly and let the escaping air make a rough [x].',
    'Austrian German · a possible pronunciation of k in “Kübel” (bucket)');
  affricate('q͡χ', 'Uvular', voiceless, seals.Uvular,
    'Lower the tongue very slightly, letting the escaping air produce a deep [χ].',
    'Chechen · the initial consonant in “кхаара” (Wednesday)');

  consonant('k͡p', 'Labial-velar', 'Plosive', voiceless,
    'The lips and the back of the tongue form two closures at almost the same time. Both are part of one stop.',
    [seals.Velar, 'Close the lips almost simultaneously. Keep the vocal folds quiet.', 'Release the tongue and lips in quick succession, directly into one vowel.'],
    'Yoruba · p in “pupa” (red)', ['kp', 'k͜p', 'double articulation', 'labiovelar stop']);
  consonant('ɡ͡b', 'Labial-velar', 'Plosive', voiced,
    'A voiced stop with nearly simultaneous closures at the lips and the soft palate.',
    [seals.Velar, 'Close your lips as well and begin a low buzz of voice.', 'Release both closures nearly together and keep the voice going into the vowel.'],
    'Yoruba · gb in “gbà” (receive)', ['gb', 'ɡb', 'g͡b', 'ɡ͜b', 'double articulation', 'labiovelar stop']);
  consonant('ɫ', 'Alveolar', 'Lateral approximant', voiced,
    'A lateral sound with a second narrowing farther back. In descriptions of English, this is the familiar dark l.',
    [seals.Alveolar, 'Allow air to pass beside the tongue. Raise the tongue back toward the soft palate as for [ɯ].', 'Hold a voiced [l] while keeping the back of the tongue raised.'],
    'English · the final l of “feel” in many accents', ['dark l', 'lˠ', 'l̴', 'pharyngealized l'], 'Velarized alveolar lateral approximant');
  vowel('ɚ', 'Mid', 'Central', 'Variable',
    'An r-colored schwa, commonly heard in unstressed syllables of rhotic English. The hook represents rhoticity.',
    'Start with [ə]. Bunch the tongue slightly or turn the tip upward, keeping a smooth r quality throughout the vowel.',
    'American English · the final syllable of “letter”', ['ə˞', 'rhotic schwa', 'r-colored schwa'], 'Rhotic mid central vowel');
  vowel('ɝ', 'Open-mid', 'Central', 'Unrounded',
    'An r-colored central vowel, often used for the stressed NURSE vowel in rhotic English. Its precise height can vary.',
    'Hold [ɜ] and bunch the tongue slightly or turn the tip upward. Listen for an r quality from the start of the vowel.',
    'American English · ir in “bird”', ['ɜ˞', 'rhotic vowel', 'r-colored vowel', 'nurse vowel'], 'Rhotic open-mid central unrounded vowel');

  window.CORE = entries;
})();
