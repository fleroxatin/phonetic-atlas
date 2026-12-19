/* Sound descriptions and examples for the IPA marks and the extIPA extensions.
 * Reference charts: https://www.internationalphoneticassociation.org/content/chart
 * and https://www.icpla.org.uk/resources (ICPLA, 2025).
 * Adapted by regrouping symbols and adding examples and pronunciation guidance.
 * Chart adaptation licensed under https://creativecommons.org/licenses/by-sa/4.0/
 * See also Ball, Howard & Miller (2018), https://doi.org/10.1017/S0025100317000147
 * and Ball (2024), https://doi.org/10.1080/02699206.2024.2365205
 * U+25CC is a visual placeholder for a host letter on the displayed marks.
 */
window.EXTENDED = (() => {
  const entries = [];

  function sound(id, symbol, name, place, manner, voice, description, steps, aliases = [], examples = []) {
    const e = {id: 'ext-' + id, symbol, name, type: 'Consonant', system: 'extIPA', place, manner, description, steps, aliases, examples};
    if (voice) e.voice = voice;
    if (manner === 'Plosive') e.aliases.push(name.replace('plosive', 'stop'));
    entries.push(e);
  }

  // Only pairs explicitly distinguished on the extIPA chart are expanded.
  function pair(id, a, b, place, manner, description, first, second, options = {}) {
    [a, b].forEach((symbol, i) => {
      const voice = i ? 'Voiced' : 'Voiceless';
      const label = options.label || (place + ' ' + manner).toLowerCase();
      const voicing = i ? 'The vocal folds vibrate, adding a low buzz.' : 'The vocal folds stay apart, so there is no buzz from the voice.';
      const contrast = i ? 'voiceless' : 'voiced';
      const aliases = [...(options.aliases || []), ...(options.variants?.[i] || [])];
      sound(id + (i ? '-voiced' : '-voiceless'), symbol, voice + ' ' + label, place, manner, voice, description,
        [first, second, voicing], aliases, ['Compare [' + (i ? a : b) + '], the ' + contrast + ' counterpart.']);
    });
  }

  const stop = 'Air stops briefly behind the closure and escapes in a short burst as the contact opens.';
  const nasal = 'The soft palate leaves a path into the nose. Air flows through it while the mouth stays sealed.';
  const friction = 'Air passing through the narrow gap produces continuous friction.';
  const side = 'Air escapes along one or both sides of the tongue through a gap narrow enough to make a hiss.';
  const vibrate = 'The airstream sets the relaxed tip fluttering so that it makes several quick contacts.';

  pair('labiodental-stop', 'p̪', 'b̪', 'Labiodental', 'Plosive',
    'A stop made with the same lip and teeth used in [f] and [v]. The contact closes the air passage completely.',
    'The lower lip rises to seal against the upper front teeth.', stop);
  pair('labioalveolar-stop', 'p͇', 'b͇', 'Labioalveolar', 'Plosive',
    'The lower lip reaches the gum ridge behind the upper teeth. This contact depends on the shape and alignment of the jaws.',
    'The lip forms a seal against the upper gum ridge, farther back than it would for [f].', stop);
  pair('dentolabial-stop', 'p͆', 'b͆', 'Dentolabial', 'Plosive',
    'A stop with the reverse contact of a labiodental. The lower teeth meet the upper lip.',
    'The upper lip rests against the edges of the lower front teeth to make a complete seal.', stop);
  pair('linguolabial-stop', 't̼', 'd̼', 'Linguolabial', 'Plosive',
    'The front of the tongue closes against the upper lip. The little double arch below the letter marks this contact.',
    'The tongue tip reaches just past the upper teeth to seal against the inside of the upper lip.', stop);
  pair('interdental-stop', 't̪͆', 'd̪͆', 'Interdental', 'Plosive',
    'A complete closure at the front of the mouth, with the tongue between the teeth.',
    'The tongue tip or blade fills the gap between the lightly parted front teeth.', stop,
    {variants: [['t̪͆'], ['d̪͆']]});
  pair('upper-pharyngeal-stop', 'ꞯ', '𝼂', 'Upper pharyngeal', 'Plosive',
    'This rare stop has a closure in the upper throat, farther back than [q] or [ɢ].',
    'The tongue root moves back to meet the upper part of the throat wall.', stop,
    {variants: [['q̠'], ['ɢ̠']]});
  pair('velodorsal-stop', '𝼃', '𝼁', 'Velodorsal', 'Plosive',
    'In a velodorsal stop the soft palate moves down to the tongue. In an ordinary velar stop the tongue rises to the palate.',
    'The back of the tongue stays relatively still while the soft palate moves down against it.', stop,
    {variants: [['ʞ'], []]});

  pair('labioalveolar-nasal', 'm͇̊', 'm͇', 'Labioalveolar', 'Nasal',
    'The lower lip makes a seal behind the upper teeth while air passes through the nose.',
    'The lower lip contacts the upper gum ridge. This position depends on how the jaws align.', nasal);
  pair('dentolabial-nasal', 'm̥͆', 'm͆', 'Dentolabial', 'Nasal',
    'A nasal sound made with the lower teeth and upper lip. Compare [ɱ], with the lip and teeth reversed.',
    'The upper lip closes gently against the lower front teeth.', nasal);
  pair('linguolabial-nasal', 'n̼̊', 'n̼', 'Linguolabial', 'Nasal',
    'The tongue meets the upper lip to make the oral closure for a nasal.',
    'The tongue tip extends past the upper teeth and forms a seal against the inside of the upper lip.', nasal,
    {variants: [['n̼̥'], []]});
  pair('interdental-nasal', 'n̪̥͆', 'n̪͆', 'Interdental', 'Nasal',
    'A nasal made with the tongue between the upper and lower front teeth.',
    'The tongue tip extends between the front teeth, closing the way out through the mouth.', nasal,
    {variants: [['n̪̥͆', 'n̪̥͆'], ['n̪͆']]});
  sound('velodorsal-nasal', '𝼇', 'Voiced velodorsal nasal', 'Velodorsal', 'Nasal', 'Voiced',
    'The soft palate moves down against the tongue to produce a nasal with a contact similar to [ŋ].',
    ['The back of the tongue stays relatively still.', 'The soft palate lowers until it meets the tongue, leaving the nasal passage open.', 'The voice resonates through the nose while the contact is held.']);

  sound('linguolabial-trill', 'r̼', 'Voiced linguolabial trill', 'Linguolabial', 'Trill', 'Voiced',
    'The tongue tip vibrates against the upper lip, well in front of the usual place for a rolled [r].',
    ['The tongue tip rests lightly near the inner edge of the upper lip.', vibrate, 'The voice continues under the flutter.']);
  sound('interdental-trill', 'r̪͆', 'Voiced interdental trill', 'Interdental', 'Trill', 'Voiced',
    'The tongue vibrates between the front teeth. The upper and lower dental marks together show its position.',
    ['The tongue tip sits between the parted front teeth with room to move.', vibrate, 'The vocal folds vibrate at the same time.'], ['r̪͆']);
  pair('velopharyngeal-trill', '𝼀', '𝼀̬', 'Velopharyngeal', 'Trill',
    'A rapid flutter accompanies friction in the passage to the nose, giving the sound a snorting quality.',
    'The soft palate approaches the back wall of the throat and leaves a narrow opening into the nose.',
    'Air moving through the gap sets the soft tissue into repeated vibration.', {aliases: ['snort', 'velopharyngeal fricative trill']});

  pair('labioalveolar-fricative', 'f͇', 'v͇', 'Labioalveolar', 'Fricative',
    'Friction forms between the lower lip and the gum ridge behind the upper front teeth.',
    'The lower lip approaches the ridge, leaving a small opening. The position depends on the alignment of the jaws.', friction);
  pair('dentolabial-fricative', 'f͆', 'v͆', 'Dentolabial', 'Fricative',
    'The upper lip and lower front teeth form the narrow opening. In [f] and [v] the lower lip approaches the upper teeth.',
    'The upper lip comes close to the edges of the lower front teeth.', friction);
  pair('bidental-fricative', 'h̪͆', 'ɦ̪͆', 'Bidental', 'Fricative',
    'The two rows of front teeth shape the sound. The tongue stays back from the gap.',
    'The upper and lower teeth come close together with the lips slightly open.', friction,
    {variants: [['h̪͆'], ['ɦ̪͆']]});
  pair('linguolabial-fricative', 'θ̼', 'ð̼', 'Linguolabial', 'Fricative',
    'Air passes between the front of the tongue and the upper lip, making a soft, sustained rustle.',
    'The tip of the tongue extends past the upper teeth and almost touches the inside of the upper lip.', friction);
  pair('interdental-fricative', 'θ̪͆', 'ð̪͆', 'Interdental', 'Fricative',
    'This transcription specifies a tongue position between the teeth for a “th” sound.',
    'The tip of the tongue sits loosely between the front teeth with a small opening above it.', friction,
    {variants: [['θ̪͆'], ['ð̪͆']]});
  pair('alveolar-nonsibilant', 'θ͇', 'ð͇', 'Alveolar', 'Fricative',
    'A broad stream of air creates soft “th”-like friction at the gum ridge. A narrow groove here would give the sharper hiss of [s] or [z].',
    'The tongue approaches the ridge behind the upper front teeth.', 'Air flows through a broad, shallow gap over the center of the tongue.',
    {label: 'alveolar non-sibilant fricative', aliases: ['ungrooved', 'slit fricative', 'nonsibilant']});
  pair('velopharyngeal-fricative', 'ʩ', 'ʩ̬', 'Velopharyngeal', 'Fricative',
    'A noisy flow of air enters the nasal cavity through a constriction behind the soft palate.',
    'The soft palate approaches the back of the throat, leaving the entrance to the nose partly open.',
    'A steady flow of air through this opening makes audible friction.', {aliases: ['posterior nasal fricative']});

  pair('linguolabial-lateral', 'ɬ̼', 'ɮ̼', 'Linguolabial', 'Lateral fricative',
    'The tongue contacts the upper lip at the center. Friction comes from the narrow passages beside the tongue.',
    'The tongue tip touches the inside of the upper lip while the sides stay slightly lowered.', side);
  pair('interdental-lateral', 'ɬ̪͆', 'ɮ̪͆', 'Interdental', 'Lateral fricative',
    'The tongue extends between the teeth as air hisses around its edges.',
    'The tongue fits between the front teeth and closes off the central path.', side,
    {variants: [['ɬ̪͆'], ['ɮ̪͆']]});
  pair('retroflex-lateral', 'ꞎ', '𝼅', 'Retroflex', 'Lateral fricative',
    'The tongue tip turns back toward the roof of the mouth. Air escaping around the sides produces friction.',
    'The tongue tip turns up and back to make contact just behind the gum ridge.', side,
    {variants: [['ɭ̝̊'], ['ɭ̝']]});
  pair('palatal-lateral', '𝼆', '𝼆̬', 'Palatal', 'Lateral fricative',
    'The front of the tongue body presses against the hard palate while its edges make a hiss.',
    'The middle of the tongue rises as for [ʎ] and blocks the central passage.', side,
    {variants: [['ʎ̝̊'], ['ʎ̝']]});
  pair('velar-lateral', '𝼄', '𝼄̬', 'Velar', 'Lateral fricative',
    'The back of the tongue blocks the central passage near the soft palate, leaving a narrow route at the side.',
    'The tongue rises as for [ʟ], with its back touching the soft palate along the midline.', side,
    {variants: [['ʟ̝̊'], ['ʟ̝']]});
  pair('alveolar-mediolateral', 'ʪ', 'ʫ', 'Alveolar', 'Mediolateral fricative',
    'Air flows over the middle of the tongue and along its side at the same time. A sharp central hiss mixes with lateral friction.',
    'The tongue forms a small groove near the gum ridge, as for [s] or [z].',
    'One side of the tongue lowers slightly, opening a second narrow channel while the central groove stays open.',
    {aliases: ['lateral lisp', 'lateral and median fricative', 'grooved lateral fricative'], variants: [['ɬ͡s'], ['ɮ͡z']]});

  // The vertical tilde replaces the former U+034B in this use.
  for (const [letter, place, closure] of [
    ['m', 'Bilabial', 'The two lips meet as for [m].'],
    ['ɱ', 'Labiodental', 'The lower lip meets the upper front teeth as for [ɱ].'],
    ['n', 'Alveolar', 'The tongue tip or blade contacts the gum ridge as for [n].'],
    ['ɳ', 'Retroflex', 'The tip of the tongue turns back to touch the area behind the gum ridge as for [ɳ].'],
    ['ɲ', 'Palatal', 'The front of the tongue body presses against the hard palate as for [ɲ].'],
    ['ŋ', 'Velar', 'The back of the tongue rises to the soft palate as for [ŋ].']
  ]) {
    pair(place.toLowerCase() + '-nasal-fricative', letter + '̥̾', letter + '̾', place, 'Nasal fricative',
      'The mouth forms the closure for [' + letter + ']. Air escapes noisily at the nostrils, adding friction to the nasal sound.',
      closure, 'The nasal passage stays open. Listen for turbulence near the nostrils as the air passes through.',
      {aliases: ['nareal fricative', 'anterior nasal fricative'], variants: [[letter + '̥͋'], [letter + '͋']]});
  }
  for (const [id, symbol, place, shape] of [
    ['linguolabial', 'l̼', 'Linguolabial', 'The tongue tip reaches forward to rest against the upper lip.'],
    ['interdental', 'l̪͆', 'Interdental', 'The tongue extends slightly between the front teeth.']
  ]) {
    sound(id + '-lateral-approximant', symbol, 'Voiced ' + id + ' lateral approximant', place, 'Lateral approximant', 'Voiced',
      'A smooth [l]-like sound made with the tongue ' + (id === 'interdental' ? 'between the teeth.' : 'at the upper lip.'),
      [shape, 'The middle of the tongue blocks the central path. Air flows smoothly around one or both sides.', 'The voice vibrates steadily throughout.']);
  }
  sound('lip-smack', 'ʬ', 'Bilabial percussive', 'Bilabial', 'Percussive', null,
    'A brief lip smack made by the impact of the two lips.',
    ['The lips begin slightly apart.', 'They come together in a single light movement. Listen for the sound at contact.'], ['lip smack', 'lip percussion']);
  sound('teeth', 'ʭ', 'Bidental percussive', 'Bidental', 'Percussive', null,
    'A short sound made when the upper and lower teeth meet.',
    ['Listen for a small tap at the moment of tooth contact.', 'A sustained hiss through a gap between the teeth would be a bidental fricative.'], ['teeth chatter', 'gnashing']);

  sound('lower-alveolar-percussive', '¡', 'Sublaminal lower alveolar percussive', 'Lower alveolar', 'Percussive', null,
    'The underside of the front of the tongue makes a single light contact behind the lower teeth.',
    ['The front of the tongue starts above the lower gum ridge.', 'It moves down in one motion, making a short audible tap against the ridge.'], ['tongue slap']);
  sound('percussive-click', 'ǃ¡', 'Alveolar click with percussive release', 'Alveolar', 'Click', null,
    'A click at the upper gum ridge ends with a second sound from the underside of the tongue.',
    ['The tongue seals against the upper gum ridge and farther back against the soft palate.', 'The tongue body lowers between the two seals. Releasing the front contact produces a click.', 'The tongue continues downward and taps the ridge behind the lower teeth.'], ['cluck click', 'sublaminal', '!¡', 'ǃꜞ']);
  sound('raspberry', 'ↀ͡r̪͆', 'Buccal interdental trill', 'Interdental', 'Trill', null,
    'The familiar raspberry sound can be written with a buccal airflow sign tied to a trill between the teeth.',
    ['The tongue tip extends between the front teeth and rests loosely near the lips.', 'Air held in the mouth moves forward as the cheeks draw in.', 'The escaping air sets the tip into a flutter.'], ['raspberry', 'buccal airstream', 'ↀ͡r̪͆']);

  sound('apical-r', 'ɹ̺', 'Apical r', 'Alveolar', 'Approximant', 'Voiced',
    'The tongue tip shapes this r sound. The inverted bridge beneath the letter specifies the active part of the tongue.',
    ['The tongue tip turns up toward the gum ridge without touching it.', 'The sides of the tongue can brace against the upper side teeth.', 'Voiced air flows through the center without a tap or a hiss.'], ['apical rhotic', 'tongue tip r']);
  sound('bunched-r', 'ɹ̈', 'Bunched r', 'Alveolar', 'Approximant', 'Voiced',
    'The tongue body bunches upward while the tip stays low. This r can sound very much like an r made with the tip raised.',
    ['The tip of the tongue rests low, near the lower front teeth.', 'The tongue body rises and its sides brace against the upper back teeth.', 'The voice continues smoothly through the central space.'], ['molar r', 'bunched rhotic']);
  pair('laminal-sibilant', 's̻', 'z̻', 'Alveolar', 'Fricative',
    'The blade just behind the tongue tip shapes this sibilant. The tip may rest low in the mouth.',
    'The tongue blade approaches the gum ridge, forming a groove.',
    'Air travels down the groove toward the teeth, producing a focused hiss.',
    {label: 'laminal alveolar sibilant', aliases: ['laminal fricative', 'laminar']});
  pair('linguolabial-affricate', 't̼͡θ̼', 'd̼͡ð̼', 'Linguolabial', 'Affricate',
    'A stop at the upper lip opens directly into friction between the tongue and lip. The tie bar links the two parts.',
    'The tip of the tongue seals against the upper lip.',
    'The contact opens by a small amount, producing a hiss as part of the same consonant.',
    {variants: [['t̼θ̼'], ['d̼ð̼']]});

  for (const [id, symbol, voice, place, release, analogy, cue] of [
    ['d-lateral', 'd𐞞', 'Voiced', 'Alveolar', 'lateral fricated', 'ɮ', 'The tongue lowers a little at one side, letting air hiss around the central closure.'],
    ['k-lateral', 'k𐞜', 'Voiceless', 'Velar', 'lateral fricated', '𝼄', 'One side of the back of the tongue lowers slightly, making a brief lateral hiss.'],
    ['t-mixed', 't𐞙', 'Voiceless', 'Alveolar', 'lateral and median', 'ʪ', 'Small openings form both at the side and in the center of the tongue, splitting the airflow.'],
    ['d-mixed', 'd𐞚', 'Voiced', 'Alveolar', 'lateral and median', 'ʫ', 'Air escapes through the middle and around one side of the tongue at the same time.'],
    ['t-bidental', 'tʰ̪͆', 'Voiceless', 'Alveolar', 'bidental aspirated', 'h̪͆', 'The tongue drops and the puff of air passes between the closely spaced front teeth.']
  ]) {
    const base = symbol[0];
    const releaseName = id === 't-bidental' ? 'bidental aspiration' : release + ' release';
    sound('release-' + id, symbol, voice + ' ' + place.toLowerCase() + ' plosive with ' + releaseName, place, 'Plosive', voice,
      'The raised sign shows a short [' + analogy + ']-like sound as [' + base + '] opens.',
      [base === 'k' ? 'The back of the tongue makes a closure at the soft palate.' : 'The tongue tip or blade closes against the gum ridge.',
       cue, 'The release is brief and belongs to the same stop.']);
  }

  // Keep spacing modifier letters intact. A dotted circle shows where a
  // combining mark attaches, or which side of a letter a modifier occupies.
  function mark(system, type, id, symbol, name, description, steps, examples, aliases = []) {
    const prefix = system === 'IPA' ? 'mark-' : 'ext-';
    entries.push({id: prefix + id, symbol, name, type, system, description, steps, examples, aliases});
  }
  const ipa = (...args) => mark('IPA', 'Diacritic', ...args);
  const supra = (...args) => mark('IPA', 'Suprasegmental', ...args);
  const ext = (...args) => mark('extIPA', 'Diacritic', ...args);
  const note = (...args) => mark('extIPA', 'Notation', ...args);

  ipa('voiceless', '◌̥', 'Voiceless', 'A small ring marks the loss or absence of vocal fold vibration.',
    ['Begin with the mouth shape of the base sound.', 'Let air pass without the buzz of the voice. Put the ring above a letter if it would collide with a descender.'],
    ['[n̥] · a voiceless nasal', '[ŋ̊] · the ring moves above the tail-bearing letter'], ['devoiced', '◌̊', '̊', 'ring below']);
  ipa('voiced', '◌̬', 'Voiced', 'The small wedge adds vocal fold vibration to a sound.',
    ['Hold the position of the base sound.', 'Add a low buzz from the voice without moving the tongue or lips.'],
    ['[s̬] · an s with voicing'], ['voicing', 'caron below']);
  ipa('aspirated', 'ʰ', 'Aspirated', 'A raised h marks a breathy interval after the release of a consonant.',
    ['Make the consonant and release it.', 'Allow a brief puff of air before full voicing starts in the next vowel.'],
    ['English · the initial [pʰ] in “pin” compared with [p] in “spin”'], ['aspiration', 'superscript h']);
  ipa('more-rounded', '◌̹', 'More rounded', 'The lips round more than usual for the sound.',
    ['Keep the tongue in position.', 'Bring the corners of the lips a little closer together and narrow the opening.'],
    ['[ɔ̹] · extra rounding on [ɔ]'], ['more rounding']);
  ipa('less-rounded', '◌̜', 'Less rounded', 'The lips round less than usual for the sound.',
    ['Start with a rounded vowel.', 'Ease the lips apart a little, keeping the tongue still.'],
    ['[u̜] · a less rounded [u]'], ['less rounding']);
  ipa('advanced', '◌̟', 'Advanced', 'A plus sign below a letter moves its articulation forward.',
    ['Locate the usual tongue position for the sound.', 'Move it slightly toward the front of the mouth while preserving its height.'],
    ['[u̟] · a fronted [u]', '[k̟] · a stop made farther forward than [k]'], ['fronted', 'fronting', '˖']);
  ipa('retracted', '◌̠', 'Retracted', 'A minus sign below the letter moves the articulation backward.',
    ['Begin in the position of the base sound.', 'Shift the main tongue gesture toward the back of the mouth.'],
    ['[e̠] · a backed [e]', '[s̠] · an s formed behind its usual position'], ['backed', 'backing', '˗']);
  ipa('centralized', '◌̈', 'Centralized', 'The vowel moves toward the central column of the vowel chart at roughly the same height.',
    ['Start with a front or back vowel.', 'Move a front vowel back or a back vowel forward, keeping the height and lip shape steady.'],
    ['[ë] · a centralized [e]'], ['centralised', 'diaeresis', 'umlaut']);
  ipa('mid-centralized', '◌̽', 'Mid-centralized', 'The vowel moves toward the mid central region of the vowel space, near [ə].',
    ['Compare the position of the base vowel with schwa.', 'Move partway toward schwa, adjusting both height and backness as needed.'],
    ['[i̽] · a lower and more central [i]'], ['mid-centralised']);
  ipa('syllabic', '◌̩', 'Syllabic', 'A consonant forms the center of a syllable and carries its beat.',
    ['Give the consonant its own syllable.', 'Sustain it without inserting a separate vowel in that syllable.'],
    ['English · the final [n̩] in one pronunciation of “button”', 'English · the last [l̩] in “bottle” for many speakers'], ['◌̍', '̍', 'syllabic consonant', 'nucleus']);
  ipa('non-syllabic', '◌̯', 'Non-syllabic', 'A vowel-like sound shares a syllable with another sound that carries the main beat.',
    ['Put the mark on the weaker part of a vowel sequence.', 'Glide into or out of the main vowel in a single beat.'],
    ['[ai̯] · the second sound is a glide'], ['nonsyllabic', 'offglide', 'diphthong', '◌̑']);
  ipa('rhoticity', '˞', 'Rhoticity', 'A small hook gives the vowel an r-colored quality.',
    ['Begin with the base vowel.', 'Bunch the tongue body or turn the tip slightly upward while sustaining the vowel.'],
    ['[ə˞] · also written [ɚ]', '[ɜ˞] · also written [ɝ]'], ['r-colored', 'r-coloured', 'rhotacization', 'ɚ', 'ɝ']);
  ipa('breathy', '◌̤', 'Breathy voiced', 'Voicing and soft air noise occur together.',
    ['Sustain the sound with a relaxed voice.', 'Let a little extra air pass so a soft breath can be heard along with the pitch.'],
    ['[a̤] · a breathy vowel', '[b̤] · a breathy voiced stop'], ['breathy voice', 'murmur']);
  ipa('creaky', '◌̰', 'Creaky voiced', 'The voice has slow or uneven pulses that can sound like individual clicks.',
    ['Listen for a low irregular vibration while the vowel continues.', 'Mark the letter whose voicing has this texture.'],
    ['[a̰] · a vowel with creaky voice'], ['creaky voice', 'vocal fry', 'laryngealized']);
  ipa('linguolabial', '◌̼', 'Linguolabial', 'The tongue tip or blade approaches the upper lip.',
    ['Begin with a tongue-tip consonant such as [t] or [n].', 'Move the point of contact forward to the inside of the upper lip.'],
    ['[t̼] · a linguolabial stop', '[n̼] · a linguolabial nasal'], ['apicolabial']);
  ipa('labialized', 'ʷ', 'Labialized', 'Lip rounding accompanies another articulation.',
    ['Shape the main consonant.', 'Round the lips as for [w] during the consonant and relax them as it ends.'],
    ['[kʷ] · a rounded [k]'], ['labialised', 'labialization', 'labialisation']);
  ipa('palatalized', 'ʲ', 'Palatalized', 'The front of the tongue body rises toward the hard palate during another sound.',
    ['Start the consonant at its usual point of contact.', 'Raise the tongue body as for [j] at the same time.'],
    ['[tʲ] · a palatalized [t]'], ['palatalised', 'palatalization', 'palatalisation']);
  ipa('velarized', 'ˠ', 'Velarized', 'The back of the tongue rises toward the soft palate during the main gesture.',
    ['Keep the primary contact in place.', 'Add a simultaneous lift at the back of the tongue.'],
    ['[lˠ] · one transcription of dark l'], ['velarised', 'velarization', 'velarisation']);
  ipa('pharyngealized', 'ˤ', 'Pharyngealized', 'A narrowing at the back of the throat accompanies another sound.',
    ['Identify the main consonant and its usual place.', 'Listen for the added resonance as the tongue root moves back during that consonant.'],
    ['[sˤ] · a pharyngealized s'], ['pharyngealised', 'pharyngealization', 'pharyngealisation']);
  ipa('dark', '◌̴', 'Velarized or pharyngealized', 'A tilde through a letter marks a secondary narrowing toward the soft palate or throat.',
    ['Retain the main tongue contact.', 'Add a back-of-tongue or tongue-root gesture. Use [ˠ] or [ˤ] when the exact location matters.'],
    ['[ɫ] · dark l'], ['dark l', 'ɫ', 'tilde overlay']);
  ipa('raised', '◌̝', 'Raised', 'The tongue moves higher for a vowel, or the gap narrows for a consonant.',
    ['Start from the original articulation.', 'Reduce the gap slightly. A narrow enough gap can give an approximant audible friction.'],
    ['[e̝] · a closer [e]', '[ɹ̝] · an alveolar fricative'], ['raising', '˔']);
  ipa('lowered', '◌̞', 'Lowered', 'The tongue moves lower for a vowel, or the gap widens for a consonant.',
    ['Start with the indicated sound.', 'Open the space a little more. On a fricative, this can remove the friction.'],
    ['[e̞] · a more open [e]', '[β̞] · a bilabial approximant'], ['lowering', '˕']);
  ipa('atr', '◌̘', 'Advanced tongue root', 'The tongue root moves forward and the space behind it expands.',
    ['Maintain the main vowel shape.', 'Move the root of the tongue a little forward while keeping the lips steady.'],
    ['[e̘] · an [e] with the root advanced'], ['ATR', '+ATR']);
  ipa('rtr', '◌̙', 'Retracted tongue root', 'The tongue root moves back, reducing the space behind it.',
    ['Start from the base vowel.', 'The tongue root shifts slightly toward the back of the throat while the lips keep their shape.'],
    ['[e̙] · an [e] with the root retracted'], ['RTR', '+RTR']);
  ipa('dental', '◌̪', 'Dental', 'The upper teeth are the point of contact for the consonant.',
    ['Start with a sound made near the gum ridge.', 'Move the tongue tip or blade forward until it touches the upper teeth.'],
    ['[t̪] · a dental stop', '[n̪] · a dental nasal'], ['dentalized', 'dentalised']);
  ipa('apical', '◌̺', 'Apical', 'The tip of the tongue makes the main contact or narrowing.',
    ['Locate the target place of articulation.', 'Raise the very tip of the tongue toward that spot, keeping the blade slightly lower.'],
    ['[s̺] · an apical s'], ['tongue tip']);
  ipa('laminal', '◌̻', 'Laminal', 'The tongue blade, just behind the tip, makes the main contact or narrowing.',
    ['Keep the tongue tip relatively low.', 'Bring the flat surface behind it toward the target place of articulation.'],
    ['[s̻] · a laminal s'], ['tongue blade', 'laminar']);
  ipa('nasalized', '◌̃', 'Nasalized', 'The nasal passage opens during an otherwise oral sound.',
    ['Hold a vowel such as [a].', 'Lower the soft palate slightly so that some air also flows through the nose.'],
    ['[ã] · a nasalized [a]', 'French · the vowel [ɔ̃] in “bon”'], ['nasalised', 'nasalization', 'nasalisation', 'tilde']);
  ipa('nasal-release', 'ⁿ', 'Nasal release', 'A stop opens into the nose while the oral closure remains in place.',
    ['Make a stop and hold the closure in the mouth.', 'Lower the soft palate to release the pressure through the nose.'],
    ['[dⁿ] · a d released through the nose'], ['nasally released']);
  ipa('lateral-release', 'ˡ', 'Lateral release', 'A stop opens at one or both sides of the tongue.',
    ['Hold the central tongue contact for a stop such as [d].', 'Lower one or both sides into an l-like shape, allowing air to escape.'],
    ['[dˡ] · a d with a lateral release'], ['laterally released']);
  ipa('unreleased', '◌̚', 'No audible release', 'The stop closure is present, but its opening produces no distinct burst.',
    ['Bring the articulators together for a stop.', 'Hold the closure until pressure falls or the following sound takes over.'],
    ['[t̚] · a t with no audible burst'], ['unreleased', 'unexploded']);
  ipa('ejective', 'ʼ', 'Ejective', 'A raised apostrophe marks a consonant whose outward airflow comes from compression above the closed vocal folds.',
    ['An oral closure and a glottal closure enclose a pocket of air.', 'The larynx rises slightly. The oral contact opens and releases the air in a sharp burst.'],
    ['[kʼ] · a velar ejective', '[sʼ] · an ejective fricative'], ['glottalic egressive', 'apostrophe']);
  ipa('tie', '◌͡◌', 'Tie bar above', 'The arc links two letters into one affricate or doubly articulated consonant.',
    ['Place the tie immediately after the first letter, before the second.', 'For an affricate, move from the stop directly into friction. For a double stop, make both closures together.'],
    ['[t͡ʃ] · a single affricate', '[k͡p] · two closures at once'], ['ligature', 'double articulation', '͡', '◌͡◌']);
  ipa('tie-below', '◌͜◌', 'Tie bar below', 'A lower tie joins the same two parts as an upper tie. It can keep other marks above the letters clear.',
    ['Type the lower tie between the two letters.', 'Read the pair as a single consonant.'],
    ['[t͜s] · the same affricate as [t͡s]'], ['ligature', 'double articulation', '͜', '◌͜◌']);


  supra('primary-stress', 'ˈ', 'Primary stress', 'The raised stroke comes before the syllable with the strongest stress in a word.',
    ['Find the most prominent beat.', 'Write the mark before the first sound in that syllable. Give the syllable its natural prominence in pitch, duration or loudness.'],
    ['English · [əˈbaʊt] “about” has stress on the second syllable'], ['main stress', 'accent']);
  supra('secondary-stress', 'ˌ', 'Secondary stress', 'The lower stroke introduces a prominent syllable with less stress than the main beat.',
    ['Find a second, weaker beat in the word.', 'Place the mark just before that syllable, keeping the primary stress more prominent.'],
    ['English · [ˌkæŋɡəˈɹuː] “kangaroo” has secondary stress on the first syllable']);
  supra('long', 'ː', 'Long', 'Two facing triangles mark extra duration on the preceding sound.',
    ['Place the length mark immediately after a vowel or consonant.', 'Hold that sound longer while maintaining its quality. Duration depends on the language and speaking rate.'],
    ['Finnish · [tuli] “fire” and [tuːli] “wind”'], ['length', 'long vowel', 'geminate', 'triangular colon']);
  supra('half-long', 'ˑ', 'Half-long', 'One triangle marks a duration between an ordinary and a long sound.',
    ['Write the single triangle after the sound.', 'Give it a little more time than usual, less than you would for [ː].'],
    ['[aˑ] · intermediate in duration between [a] and [aː]'], ['half length', 'half long']);
  supra('extra-short', '◌̆', 'Extra-short', 'A breve above a letter indicates a particularly brief sound.',
    ['Keep the quality of the base sound recognizable.', 'Move quickly into the next sound without adding a separate beat.'],
    ['[ə̆] · a very brief schwa'], ['breve', 'extra short', 'ultrashort']);
  supra('minor-boundary', '|', 'Minor group boundary', 'A single vertical line divides smaller rhythmic groups within an utterance.',
    ['Listen for a small grouping boundary, often at the end of a rhythmic foot.', 'Place the line between the two groups. A silent pause is optional.'],
    ['[ˈwʌn | ˈtuː | ˈθɹiː] · three separate rhythmic groups'], ['foot group', 'minor break', 'single bar']);
  supra('major-boundary', '‖', 'Major group boundary', 'A double vertical line marks the edge of a larger intonation group.',
    ['Follow the pitch pattern until one intonation phrase ends.', 'Mark its boundary before the next phrase begins.'],
    ['[ˈjɛs ‖ ˈlɛts ˈɡoʊ] · “Yes. Let’s go.”'], ['intonation group', 'major break', 'double bar', '||']);
  supra('syllable-break', '.', 'Syllable break', 'A dot locates the boundary between two syllables.',
    ['Find the two syllable centers.', 'Place the dot at the division between the syllables and keep the speech flowing.'],
    ['[a.i] · two syllables, compared with one in [ai̯]'], ['syllable division', 'syllable boundary', 'dot']);
  supra('linking', '‿', 'Linking', 'A curved line shows that neighboring words or sounds run together without a break.',
    ['Place the linking mark across the boundary.', 'Move directly into the next sound, preserving a continuous rhythm.'],
    ['French · [le.z‿a.mi] “les amis” with liaison'], ['liaison', 'absence of a break', 'undertie']);

  // Tone letters follow the syllable. A combining accent goes on its nucleus.
  const tone = (...args) => mark('IPA', 'Tone', ...args);
  for (const [id, letter, accent, name, target, cue, number, accentName] of [
    ['extra-high', '˥', '̋', 'Extra-high', 'the highest', 'Hold the vowel at the top of your comfortable speaking range.', '5', 'double acute'],
    ['high', '˦', '́', 'High', 'a high', 'Keep the pitch above the middle of your speaking range, leaving room to go higher.', '4', 'acute'],
    ['mid', '˧', '̄', 'Mid', 'the middle', 'Sustain a vowel around the middle of your speaking range.', '3', 'macron'],
    ['low', '˨', '̀', 'Low', 'a low', 'Keep the pitch below the middle of your speaking range, leaving room to go lower.', '2', 'grave'],
    ['extra-low', '˩', '̏', 'Extra-low', 'the lowest', 'Use the bottom of your comfortable speaking range.', '1', 'double grave']
  ]) {
    const description = 'The pitch stays at ' + target + ' level in a five-level scale relative to the speaker’s own range.';
    const examples = ['[a' + letter + '] and [a' + accent + '] · two ways to write the same pitch level'];
    tone(id, letter, name + ' tone', description,
      [cue, 'Keep the pitch steady. The short horizontal line shows level ' + number + ' of 5, counting upward.'],
      examples, ['level tone', 'Chao ' + number]);
    tone(id + '-accent', '◌' + accent, name + ' tone accent', description,
      ['Write the ' + accentName + ' above the syllable nucleus.', cue], examples, [accentName, 'level tone']);
  }
  for (const [id, letters, accent, name, shape, cue, number] of [
    ['rising', '˩˥', '̌', 'Rising', 'rises from low to high', 'Start low and slide the voice smoothly upward.', '15'],
    ['falling', '˥˩', '̂', 'Falling', 'falls from high to low', 'Start high and glide downward in a single beat.', '51'],
    ['high-rising', '˧˥', '᷄', 'High rising', 'rises through the upper part of the range', 'Start near the middle of your range and finish high.', '35'],
    ['low-rising', '˩˧', '᷅', 'Low rising', 'rises through the lower part of the range', 'Start low and finish near the middle of your range.', '13'],
    ['rising-falling', '˧˦˨', '᷈', 'Rising–falling', 'rises to a peak and then drops', 'Begin around the middle of your range, go up and end lower than you began.', '342']
  ]) {
    const examples = ['[a' + letters + '] · a contour also represented more generally by [a' + accent + ']'];
    const description = 'The pitch ' + shape + ' within a single syllable.';
    tone(id, letters, name + ' tone', description, [cue, 'Keep the vowel continuous as the pitch changes. Read the pitch levels from left to right.'],
      examples, ['contour tone', 'Chao ' + number, id]);
    tone(id + '-accent', '◌' + accent, name + ' tone accent', description,
      ['Write the accent above the vowel to show the overall contour.', cue], examples, ['contour tone', id]);
  }
  tone('downstep', 'ꜜ', 'Downstep', 'A following tone starts at a lower pitch than its usual level in the current sequence.',
    ['Put the arrow immediately before the affected tone or syllable.', 'Step down to the new level at its onset and maintain the indicated contour.'],
    ['[áꜜá] · a second high tone at a lower pitch'], ['downstepped']);
  tone('upstep', 'ꜛ', 'Upstep', 'A following tone starts at a higher pitch than its usual level in the current sequence.',
    ['Place the arrow before the affected tone or syllable.', 'Step up to the new level at its onset and then follow the marked tone.'],
    ['[áꜛá] · a second high tone at a higher pitch'], ['upstepped']);
  tone('global-rise', '↗', 'Global rise', 'A rising pitch trend extends over a larger stretch of speech.',
    ['Place the arrow at the start of the relevant stretch.', 'Raise the general pitch gradually while preserving local accents.'],
    ['[↗ma ma ma] · an upward trend across three syllables'], ['rising intonation']);
  tone('global-fall', '↘', 'Global fall', 'A falling pitch trend extends over a larger stretch of speech.',
    ['Place the arrow at the start of the relevant stretch.', 'Lower the general pitch gradually while preserving local accents.'],
    ['[↘ma ma ma] · a downward trend across three syllables'], ['falling intonation']);

  ext('spread', '◌͍', 'Labial spreading', 'The corners of the lips draw apart during the sound.',
    ['Keep the primary tongue position.', 'Draw the lips outward a little and hold this shape through the sound.'],
    ['[s͍] · s with spread lips'], ['lip spreading', 'spread']);
  ext('strong', '◌͈', 'Strong articulation', 'The sound has a more forceful articulatory gesture than expected in its context.',
    ['Compare the sound with a similar one in the same recording.', 'Mark a noticeably firmer gesture with the double vertical stroke below the letter.'],
    ['[f͈] · a strongly articulated f'], ['reinforced', 'tense']);
  ext('weak', '◌͉', 'Weak articulation', 'The articulators make a reduced gesture, sometimes producing faint friction or incomplete contact.',
    ['Listen for the place and manner of the sound.', 'Put the mark below the letter when the gesture is weaker than expected.'],
    ['[v͉] · a weakly articulated v'], ['weakened', 'reduced articulation']);
  ext('reiteration', '\\', 'Reiterated articulation', 'A backslash separates repeated attempts at a sound or sequence.',
    ['Write each repetition in the order heard.', 'Separate the attempts with a backslash, keeping any differences in their sounds.'],
    ['[t\\t\\ta] · the initial stop occurs three times'], ['repetition', 'reiteration', 'stutter', 'backslash']);
  ext('partial-denasal', '◌͊', 'Partial denasalization', 'The nasal component of a sound such as [m] is reduced. Some air still passes through the nose.',
    ['Listen for a weakened nasal resonance.', 'Use the mark above the nasal letter if some nasality remains. A completely oral stop can be written with its own symbol.'],
    ['[m͊] · a nasal sound with less nasal resonance than [m]'], ['partially denasal', 'denasalized', 'denasalisation']);
  ext('nasal-escape', '◌̾', 'Fricative nasal escape', 'The vertical tilde marks noisy airflow at the nostrils. On a nasal letter it creates a nasal fricative.',
    ['Identify the main sound.', 'Listen for audible turbulence at the nostrils during that sound and add the mark above the base letter.'],
    ['[v̾] · v with noisy nasal airflow', '[n̾] · an alveolar nasal fricative'], ['nareal', 'nasal emission', '◌͋', '͋']);
  ext('velopharyngeal-friction', '𐞐', 'Velopharyngeal friction', 'A raised form of [ʩ] marks friction near the soft palate during another sound.',
    ['Identify the main articulation.', 'If air passing behind the soft palate creates extra friction, write the raised symbol after the main letter.'],
    ['[s𐞐] · s with simultaneous velopharyngeal noise'], ['posterior nasal friction', '◌͌', '͌']);
  ext('ingressive', '↓', 'Ingressive airflow', 'The airflow is directed inward during the marked sound.',
    ['Identify the sound and the direction of the moving air.', 'Write the downward arrow immediately after the letter for an inward airstream.'],
    ['[ə↓] · a schwa on an inward breath'], ['inhalation', 'inward airflow']);
  ext('egressive', '↑', 'Egressive airflow', 'This older extIPA convention explicitly marks outward airflow, usually left implicit in ordinary speech.',
    ['Identify a segment in which the outward direction is worth specifying.', 'Place the upward arrow after that symbol and explain the convention in the transcription key.'],
    ['[ə↑] · a schwa on an outward breath'], ['exhalation', 'outward airflow']);
  for (const [symbol, direction] of [['◌͔', 'right'], ['◌͕', 'left']]) {
    ext('offset-' + direction, symbol, 'Articulation offset to the ' + direction,
      'The main articulatory gesture is displaced toward the ' + direction + ' of the midline.',
      ['Specify the viewing perspective in the transcription notes.', 'Mark the direction of the main gesture. The direction of escaping air may differ.'],
      ['[s' + symbol.slice(1) + '] · an s whose gesture is shifted ' + direction], ['asymmetric', 'lateral offset']);
  }
  ext('whistle', '◌͎', 'Whistled articulation', 'A clear, concentrated whistle accompanies the consonant.',
    ['Listen for a distinct pitch within the friction.', 'Write the mark beneath the consonant for as long as the whistle is present.'],
    ['[s͎] · a whistled s'], ['whistling', 'whistle']);
  ext('slide', '◌͢◌', 'Sliding articulation', 'The articulation moves from one position to another within a single consonant.',
    ['Write the starting and finishing positions with a connecting arrow below.', 'Move smoothly between the positions during a continuous flow of air.'],
    ['[θ͢s] · an uninterrupted slide from a th sound into s'], ['slurred', 'consonantal diphthong']);
  ext('dento', '◌͆', 'Lower dental contact', 'The upper dental-shaped mark identifies the lower teeth as a contact point. On a lip sound it indicates a dentolabial articulation.',
    ['Identify which lip or tongue surface approaches the lower teeth.', 'Put the mark above the letter to show that contact.'],
    ['[f͆] · upper lip and lower teeth'], ['dentolabial', 'lower teeth', 'bridge above']);
  ext('interdental', '◌̪͆', 'Interdental or bidental contact', 'Dental marks above and below the letter indicate involvement of both rows of teeth.',
    ['For a tongue sound, the tongue lies between the front teeth.', 'On a glottal fricative letter, the pair of marks indicates friction between the teeth themselves.'],
    ['[n̪͆] · interdental nasal', '[h̪͆] · bidental fricative'], ['◌̪͆', 'double dental']);
  ext('alveolar', '◌͇', 'Alveolar contact', 'The double line identifies the gum ridge behind the upper teeth as the target.',
    ['Identify the articulator that approaches the ridge.', 'Add the mark under the base letter to specify an alveolar contact or narrowing.'],
    ['[θ͇] · a non-sibilant alveolar fricative', '[p͇] · the lower lip contacts the ridge'], ['labioalveolar', 'alveolarized']);

  ext('prevoicing', 'ˬ◌', 'Pre-voicing', 'Voicing starts before the main articulation begins.',
    ['Listen for a brief buzz leading into the segment.', 'Place the low wedge immediately before the letter.'],
    ['[ˬz] · the voice starts before the frication'], ['prevoicing', 'voice onset']);
  ext('postvoicing', '◌ˬ', 'Post-voicing', 'Voicing continues beyond the end of the main articulation.',
    ['Listen for vocal vibration after the consonant ends.', 'Place the low wedge immediately after the letter.'],
    ['[zˬ] · the voice outlasts the frication'], ['postvoicing']);
  ext('postcreak', '˷', 'Post-creak', 'A short period of creaky voice follows the segment.',
    ['Listen for irregular vocal pulses just after the main sound.', 'Place a low spacing tilde after its letter.'],
    ['[a˷] · a creaky offglide follows the vowel'], ['postcreak', 'creaky offglide']);

  for (const [id, suffix, label, timing, placement] of [
    ['partial', '᪽', 'Partial', 'to a reduced degree or for only part of its duration', 'enclose the mark in a pair of small parentheses'],
    ['initial', '᫃', 'Initial partial', 'at the beginning', 'add a small left parenthesis to the mark'],
    ['final', '᫄', 'Final partial', 'at the end', 'add a small right parenthesis to the mark']
  ]) {
    ext(id + '-devoicing', '◌̥' + suffix, label + ' devoicing',
      'In a normally voiced sound, vocal vibration weakens ' + timing + '.',
      ['Compare the buzz of the voice with the continuing oral sound.', 'Use the voiceless ring and ' + placement + '.'],
      ['[z̥' + suffix + '] · ' + label.toLowerCase() + ' devoicing of [z]'], ['devoiced', 'voicing timing']);
    ext(id + '-voicing', '◌̬' + suffix, label + ' voicing',
      'In a normally voiceless sound, vocal vibration is present ' + timing + '.',
      ['Listen for a buzz alongside the main sound.', 'Use the voicing wedge and ' + placement + '.'],
      ['[s̬' + suffix + '] · ' + label.toLowerCase() + ' voicing of [s]'], ['partly voiced', 'voicing timing']);
  }
  ext('preaspiration', 'ʰ◌', 'Pre-aspiration', 'A breathy or voiceless interval precedes the consonant.',
    ['Let a short h-like sound lead into a stop.', 'Write the raised h before the stop to show this order.'],
    ['[ʰp] · breath precedes the lip closure'], ['preaspirated', 'preaspiration']);
  ext('unaspirated', '˭', 'Unaspirated', 'Two short raised lines explicitly mark the absence of aspiration.',
    ['Release the stop without a distinct puff of air.', 'Move directly into the sound that follows.'],
    ['[p˭] · a released p without aspiration'], ['no aspiration']);
  ext('long-aspiration', 'ʰʰ', 'Long aspiration', 'The interval of air noise following a stop lasts longer than usual.',
    ['Release the consonant and sustain the breathy interval before the next vowel.', 'Use two raised h letters or the raised h with a superscript length mark.'],
    ['[tʰʰ] or [tʰ𐞁] · a prolonged puff after t'], ['ʰ𐞁', 'extended aspiration']);


  for (const [symbol, length] of [['(.)', 'Short'], ['(..)', 'Medium'], ['(...)', 'Long']]) {
    mark('extIPA', 'Suprasegmental', length.toLowerCase() + '-pause', symbol, length + ' pause',
      'The speaker leaves a ' + length.toLowerCase() + ' silence relative to the surrounding rhythm.',
      ['Listen to the gap between two stretches of speech.', 'Use the number of dots to indicate relative duration. If you know the exact time, write it in seconds.'],
      ['[ma ' + symbol + ' na] · silence between two syllables'], ['silence']);
  }
  mark('extIPA', 'Suprasegmental', 'timed-pause', '(1.3)', 'Measured pause',
    'A duration in parentheses records how long a silence lasts in seconds.',
    ['Measure from the end of one stretch of speech to the beginning of the next.', 'Put the measured number in parentheses where the pause occurs.'],
    ['[ma (1.3) na] · a pause of 1.3 seconds'], ['timed pause', 'seconds']);

  // The braces show scope. Examples use plain-text labels in place of subscript text.
  for (const [id, tag, name, meaning, alias] of [
    ['loud', 'f', 'Loud speech', 'louder than the surrounding speech', 'forte'],
    ['louder', 'ff', 'Very loud speech', 'markedly louder than usual', 'fortissimo'],
    ['quiet', 'p', 'Quiet speech', 'quieter than the surrounding speech', 'piano'],
    ['quieter', 'pp', 'Very quiet speech', 'markedly quieter than usual', 'pianissimo'],
    ['fast', 'allegro', 'Fast speech', 'faster than the surrounding speech', 'speed'],
    ['slow', 'lento', 'Slow speech', 'slower than the surrounding speech', 'tempo'],
    ['louden', 'crescendo', 'Increasing loudness', 'gradually louder', 'volume'],
    ['slowdown', 'rallentando', 'Decreasing speed', 'gradually slower', 'tempo']
  ]) {
    mark('extIPA', 'Suprasegmental', id, tag.length <= 2 ? '{' + tag + '}' : tag, name,
      'The marked passage becomes ' + meaning + '. This label borrows a convention from music.',
      ['Enclose the affected stretch in braces.', 'Put “' + tag + '” just inside each brace, usually as a subscript. Read the label as a direction for the whole passage.'],
      ['{ ' + tag + ' ma na ' + tag + ' } · both syllables are covered'], [alias, 'rhythm', 'prosody']);
  }
  note('silent', '( )', 'Silent articulation', 'Parentheses around a letter show a visible speech movement made silently.',
    ['Identify the sound suggested by the visible movement.', 'Put its symbol in parentheses in sequence with any spoken sounds.'],
    ['[(m)] · silent lip closure for m'], ['mouthing', 'silent gesture']);
  note('noise', '⸨ ⸩', 'Extraneous noise', 'Double parentheses mark an outside sound or a portion of speech obscured by noise.',
    ['Describe the noise or estimate how much speech it covers.', 'Put that information inside double parentheses at the point where the noise occurs.'],
    ['⸨door⸩ · a door sound in the recording', '⸨2σ⸩ · two obscured syllables'], ['(( ))', 'overlap', 'obscured speech']);
  note('unknown', '◯', 'Indeterminate sound', 'An empty circle holds the place of a sound that cannot be identified.',
    ['Use one circle for each unclear segment that can be heard.', 'If the sound class is clear, write its identifying letter in the circle.'],
    ['[a◯a] · an unclear segment between two vowels'], ['unidentified', 'unknown', 'uncertain']);
  for (const [symbol, id, category, className, alias] of [
    ['Ⓒ', 'consonant', 'consonant', 'a consonant', 'C⃝'],
    ['Ȼ⃝', 'obstruent', 'obstruent', 'an obstruent such as a stop, fricative or affricate', 'obstruent'],
    ['Ⓕ', 'fricative', 'fricative', 'a fricative with audible turbulence', 'F⃝'],
    ['Ⓛ', 'liquid', 'liquid', 'a liquid such as an l-like or r-like sound', 'L⃝'],
    ['Ⓖ', 'glide', 'glide', 'a glide such as [j] or [w]', 'G⃝'],
    ['Ⓝ', 'nasal', 'nasal', 'a nasal consonant', 'N⃝'],
    ['Ⓟ', 'plosive', 'plosive', 'a stop with a brief closure', 'P⃝'],
    ['Ⓡ', 'rhotic', 'rhotic or resonant', 'an r-like sound or, in a broader convention, a resonant', 'R⃝'],
    ['Ⓢ', 'sibilant', 'sibilant', 'a consonant with a distinct hiss or buzz', 'S⃝'],
    ['Ⓣ', 'accent', 'tone or accent', 'a tone or accent whose exact pattern is unclear', 'T⃝'],
    ['Ⓥ', 'vowel', 'vowel', 'a vowel whose precise quality is unclear', 'V⃝'],
    ['Ṽ⃝', 'nasal-vowel', 'nasal vowel', 'a vowel with audible nasal resonance', 'Ṽ⃝'],
    ['Ʞ⃝', 'click', 'click', 'a click consonant', 'Ⓚ'],
    ['σ⃝', 'syllable', 'syllable', 'a single syllable with unclear contents', 'sigma']
  ]) {
    note('unknown-' + id, symbol, 'Indeterminate ' + category,
      'The listener can identify ' + className + ' but cannot give a more precise transcription.',
      ['Use the circled class symbol in place of the uncertain material.', 'Add only the features you can identify reliably.'],
      [symbol + ' · the circle signals partial identification'], ['unknown', 'uncertain', 'unidentified', alias]);
  }
  note('uncertain', 'ⓚ', 'Tentative identification', 'A circle around an ordinary phonetic letter means the listener thinks it is probably that sound.',
    ['Choose the most likely phonetic symbol.', 'Circle it to show uncertainty. A circled capital class label has a broader meaning.'],
    ['ⓚ · probably [k]', 'Ⓟ · some plosive, place unclear'], ['probable', 'uncertain', 'k⃝']);
  note('no-symbol', '*', 'Sound without a symbol', 'An asterisk refers to a sound or feature that cannot be represented adequately with the available symbols.',
    ['Insert the asterisk where the sound occurs.', 'Repeat the asterisk in a note and describe the sound or gesture in words.'],
    ['[a*i] · the note explains the sound heard between the vowels'], ['asterisk', 'unrepresented', 'unavailable symbol']);

  return entries;
})();
