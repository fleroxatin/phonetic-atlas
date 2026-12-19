# Phonarium

[Open the library](https://fleroxatin.github.io/phonetic-atlas/) · [Browse categories](https://fleroxatin.github.io/phonetic-atlas/#/?view=categories) · [Open the IPA and extIPA charts](https://fleroxatin.github.io/phonetic-atlas/#/?view=chart)

A plain HTML, CSS, and JavaScript reference for speech sounds and transcription. Use `/` to focus search. Try a symbol, a feature like **bilabial**, an alias like **schwa**, or a language name. Choose a row for a pronunciation or notation guide.

Lists open in Unicode code point order, so punctuation appears before letters. Dotted circles used to display combining marks are ignored. Choose [Symbol A–Z](https://fleroxatin.github.io/phonetic-atlas/#/?sort=symbol) for letters first or [Name A–Z](https://fleroxatin.github.io/phonetic-atlas/#/?sort=name) for alphabetical sound names. Search defaults to the best matches, with Unicode order breaking ties.

The library includes **13,808 entries** covering chart symbols, documented transcriptions, historical letters, practice glides, voice settings and other notations. These are not all separate sounds. [Data sources, licenses and JSON export](data/REFERENCE.md)

Browse [diphthongs](https://fleroxatin.github.io/phonetic-atlas/#/?kind=Diphthong), [triphthongs](https://fleroxatin.github.io/phonetic-atlas/#/?kind=Triphthong), [historical forms](https://fleroxatin.github.io/phonetic-atlas/#/?system=Historical) or [voice qualities](https://fleroxatin.github.io/phonetic-atlas/#/?system=VoQS). Searching `ao`, `[a] → [o]` or `a -> o` finds the same [named transition](https://fleroxatin.github.io/phonetic-atlas/#/sound/inv-61-6f). Look up an individual Unicode character with a code such as `U+0259`.

## Pronunciation audio

The original 3,202 consonant and vowel entries retain their audio. Use **Filters → Audio** to browse [235 entries with recordings](https://fleroxatin.github.io/phonetic-atlas/#/?audio=recording) or [2,967 entries with AI samples](https://fleroxatin.github.io/phonetic-atlas/#/?audio=ai). Clips load on demand. Additional reference entries have no audio. Personal entries stay in your browser and are outside this collection.

The **AI** label marks synthetic approximations for 1,913 consonants and 1,054 vowels. Most consonants occur between two [a] vowels. Unreleased stops follow a single [a]. Isolated non-syllabic vowels glide into [a]. Where a vertical bar separates alternative transcriptions, the audio and the guide follow the first variant.

The generator models resonance, voicing, noise and timing and uses the [Vocos neural vocoder](https://huggingface.co/charactr/vocos-mel-24khz) via [ONNX](https://huggingface.co/audiojs/vocos-mel-24khz). Clicks and the percussive sound combine short modeled transients with synthesized vowels. The resulting mono MP3s use a 24 kHz sample rate. The clips have been checked for playback, silence and clipping. They have not been individually validated by phoneticians. Rare articulations and fine distinctions may sound alike.

## Personal library

Create a sound from scratch or use an existing guide as a template. The source label **Phonarium** identifies sounds you created or imported. My sounds and Saved are private to the current browser profile and site origin. Use **My sounds → Export library** for a JSON backup. Import merges bookmarks and adds new IDs, preserving entries already in the library. Custom detail links only work where the corresponding entry exists.

## Data and credits

- The IPA and extIPA reference and interactive tables adapt the [IPA chart](https://www.internationalphoneticassociation.org/content/chart) by the International Phonetic Association and [extIPA chart](https://www.icpla.org.uk/resources) by ICPLA. The adapted charts use [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Selected example words are from the [UCLA Phonetics Lab Archive](https://archive.phonetics.ucla.edu/).
- The language inventory adapts [PHOIBLE 2.0](https://phoible.org/) by Steven Moran and Daniel McCloy (eds.), 2019, under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). See [inventory notes](data/INVENTORY.md) for conventions, source abbreviations, processing, and licensing.
- Recording links adapt the [Wikimedia Commons IPA index](https://commons.wikimedia.org/wiki/Module:IPA_symbol/data) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Recordings stream directly from Wikimedia on request. Each recorded entry links to the original file page for its author, terms, and license.
- [Gentium](assets/OFL.txt), [DM Sans](assets/dm-sans-LICENSE.txt), and [Newsreader](assets/newsreader-LICENSE.txt) are distributed under the SIL Open Font License.

## Running locally

Serve this directory over HTTP on localhost. For example, run `python -m http.server 8000` with Python 3, then open [localhost](http://localhost:8000/). No build or package installation is required. GitHub Pages publishes from the repository root on `main`.
