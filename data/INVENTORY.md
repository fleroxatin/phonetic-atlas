# Phonetic Atlas inventory notes

The inventory in [inventory.js](inventory.js) adapts **[PHOIBLE 2.0](https://phoible.org/)**, edited by Steven Moran and Daniel McCloy, 2019. Max Planck Institute for the Science of Human History, Jena. [Archived release](https://doi.org/10.5281/zenodo.2626687).

The PHOIBLE inventory data and this adaptation are available under [Creative Commons Attribution-ShareAlike 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/). The editors and contributors have no responsibility for the new labels, practice notes, or interface. Those materials do not imply their endorsement.

## What the numbers mean

We grouped the 105,467 rows in the [version 2.0 CSV](https://github.com/phoible/dev/blob/v2.0/data/phoible.csv) by the exact spelling of the **Phoneme** field. This yielded 3,175 distinct transcriptions across 3,020 inventories.

| Source category | Distinct strings |
| --- | ---: |
| Consonant | 2,021 |
| Vowel | 1,094 |
| Tone | 60 |

The [release notes](https://github.com/phoible/dev/releases/tag/v2.0) report 3,183 segment types. Our count follows the distinct strings in this particular CSV. Alphabet entries with matching transcriptions also show the inventory data, so the same transcription can belong to both collections.

Each count on a sound page is the number of distinct inventory IDs that contain that exact spelling. Two inventories may describe the same language. Two letters or spellings may represent similar sounds. The language examples show up to four sources, giving priority to distinct language codes and to entries without a marginal flag. A marginal entry might occur mainly in loanwords. Language and variety names are searchable, with capitalization and punctuation cleaned up for display. The full source includes allophones and other information beyond this index.

## Reading an entry

- The labels and approximate pronunciation guides interpret the symbols using [PHOIBLE conventions](https://phoible.org/conventions) and the consonant voicing features in the CSV. Individual languages, sources, and speakers vary. A scan of a notation cannot settle every phonetic detail.
- In a transcription such as **t̪|t**, the vertical bar separates alternatives. PHOIBLE treats the whole expression as one inventory item. The distinct dental click symbol is **ǀ**.
- Transcriptions with several letters can describe a single phoneme. **t̠ʃ** combines a stop and a fricative. **kǃ** combines a back closure with an alveolar click. For a vowel glide, the listed vowel features describe the starting target.
- In tone patterns, **1** is the lowest relative pitch and **5** the highest. An arrow pointing down indicates downstep.
- These are records from a sample of language descriptions. Some sounds have no surviving documentation. The same language can have multiple analyses or spellings.

## Finding a source

For example, [Korean · SPA #1](https://phoible.org/inventories/view/1) is the Korean inventory from the Stanford Phonology Archive in PHOIBLE. The number after **#** links to the inventory and its bibliography. The [PHOIBLE contributors](https://phoible.org/contributors) and [inventory documentation](https://phoible.org/faq) describe the collections.

| Code | Source or contributors |
| --- | --- |
| AA | Christian Chanard and Rhonda L. Hartell, African language inventories |
| EA | Dmitry Nikolaev, Andrey Nikulin, and Anton Kukhto, Eurasian phonological inventories |
| ER | Erich R. Round, Australian phonemic inventories |
| GM | Christopher Green and Steven Moran |
| PH | Steven Moran, Daniel McCloy, and Richard Wright |
| RA | N. Ramaswami, Indian language inventories |
| SAPHON | Lev Michael, Tammy Stark, and Will Chang, South American Phonological Inventory Database |
| SPA | Stanford Phonology Archive |
| UPSID | UCLA Phonological Segment Inventory Database |
| UZ | Steven Moran, University of Zurich |
