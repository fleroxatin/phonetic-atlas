# Phonarium reference data

This edition contains 13,808 entries, not 13,808 distinct human sounds. A spelling, a chart symbol, a voice setting and a constructed transition are different kinds of records. Use the source and form filters to separate them. Displayed source counts can overlap when two resources describe the same entry.

## Data and adaptations

* The original 3,379 IDs retain their IPA, extIPA and [PHOIBLE](INVENTORY.md) assignments. The [IPA chart](https://www.internationalphoneticassociation.org/content/chart) and [ICPLA resources](https://www.icpla.org.uk/resources) are the chart references. The browser chart stays focused on the original chart entries. Eight supplemental examples illustrate extIPA conventions in the list. The clinical notation examples are illustrative and are not diagnostic guidance.
* [Cross-Linguistic Transcription Systems 2.3.1](https://doi.org/10.5281/zenodo.23693169), Johann-Mattis List, Cormac Anderson, Tiago Tresoldi, Christoph Rzymski and Robert Forkel, 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The build uses [sounds and graphemes](https://github.com/cldf-clts/clts/tree/v2.3.1/data). All 8,765 Broad IPA records are indexed. We merge matching categories and normalized spellings, keep the CLTS analysis and generated flag, exclude sound-class codes and deduplicate spelling pairs. 6,573 records add new entries. Derived pronunciation instructions are approximate, not quotations or verified recordings. See the [dataset bibliography](https://github.com/cldf-clts/clts/blob/v2.3.1/data/references.bib).
* Alternative spellings include Uralic phonetic notation (UPA), Americanist notation (NAPA), the Global Lexicostatistical Database (GLD), and ASJPcode. Identical spellings are grouped by transcription on sound pages. An alternate spelling with several possible readings links to all of them. A spelling match is not proof of phonetic identity or attestation in a particular language.
* X-SAMPA uses [PanPhon’s IPA mappings](https://github.com/dmort27/panphon/blob/c963ab8870e4434432839b99329a36a572bf22e7/panphon/data/ipa-xsampa.csv), [MIT license](Panphon-LICENSE.txt), with selected additions and corrections in the build script. These are cross-references, not a general-purpose transcription converter.
* The 90 historical and 13 specialist records in [special.js](special.js) are selected comparisons, including joined forms, alternative clicks and specialist vowel letters. See [historical IPA charts](https://www.internationalphoneticassociation.org/IPAcharts/IPA_charts_HHD/IPA_charts_HHD.html) and the [survey of additional symbols](https://en.wikipedia.org/wiki/Obsolete_and_nonstandard_IPA_symbols). A historical listing does not imply formal IPA adoption or withdrawal. A modern comparison is contextual and should not automatically replace the original.
* The 56 voice settings follow the Voice Quality Symbols chart, Martin J. Ball, John H. Esling and B. Craig Dickson (2016), via [ICPLA](https://www.icpla.org.uk/resources). The entries show Unicode representations and examples of scope. These labels apply to a stretch of speech rather than a segment.
* [Unicode Character Database 18.0](https://www.unicode.org/Public/18.0.0/ucd/UnicodeData.txt), [license](Unicode-LICENSE.txt). Coverage includes IPA Extensions, Phonetic Extensions and Supplement, spacing modifiers, tone letters, combining marks and selected extended Latin ranges. See [Unicode, chapter 7](https://unicode.org/versions/Unicode18.0.0/core-spec/chapter-7/). Not every character is IPA. Names describe written characters, not pronunciation. The dotted circle is a display aid.
* Two subsets of [GNU Unifont 18.0.02](https://unifoundry.com/unifont/index.html) and Unifont Upper provide 189 fallback glyphs under the [SIL Open Font License 1.1](../assets/Unifont-OFL.txt). The original outlines are subset and compressed to WOFF2.

## Vowel sequences

The 1,305 diphthong and 41 triphthong names describe each target separately, including modifiers. For example, [ao](https://fleroxatin.github.io/phonetic-atlas/#/sound/inv-61-6f) moves from an open front unrounded vowel to a close-mid back rounded vowel. The main feature filters describe the first target. Identically repeated vowel letters are classified separately. Inventory spellings alone cannot establish syllabification or timing.

The 30 basic vowels give 870 ordered pairs of different target qualities. The Practice source adds 656 pairs absent from the catalogs plus three isolated component targets. These are constructed for study, **not** additional language attestations. A source's generated BIPA flag, by contrast, refers to how CLTS obtained the spelling.

## Rebuild and export

The site can run directly from the checked-in data. With a recent Node.js version, run from the repository root:

```sh
npm ci --prefix tools
npm run build --prefix tools
npm test --prefix tools
node tools/check.mjs --export phonarium.json
```

The build needs network access. The checks and optional JSON export work offline without npm dependencies. Export creates a new file without replacing an existing one. The JSON contains source notes, counts and an entries array. Each record has an ID, symbol, name, primary system, type, description and steps. Target IDs point into the same array. Optional catalog data includes the Broad IPA spelling, feature name, generated flag and dataset/spelling pairs. Personal entries, bookmarks and audio files are not exported.
