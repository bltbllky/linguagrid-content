# B1 fill-the-gap distractor variety: proposed swaps (Q-12, 2026-12-13)

Findings only. **No data was changed**; `data/sentences/sentences.json` is untouched, no `reviewed` flag is set, and any swap is an
owner row in a later batch. Sheet: `review/b1-distractor-variety-swaps.csv` (`id, dutch, field, current, suggestion, reason, severity`, all `style`).

## What was counted

Live staged file at `8a5bede`: **1,147 rows** (the queue said 684; the B1 batches since then are in). All are B1 rows, `reviewed: true`.
Each of `schuin`, `vochtig`, `bewolkt` (adjectives), `smelten` (verb), `bonus`, `deadline`, `vacature`, `bijlage` (nouns, de) is a distractor **7 times**,
which is exactly the cap of the README ("no distractor word used more than 7 times"). So nothing breaks a rule; this is about variety.

- The same triples sit together: `schuin, vochtig, bewolkt` in four rows, `bonus, deadline, vacature` in three rows (plus `bijlage` in others) and `lekken, smelten, bloeien` in four rows.
  A player who sees them a few times learns to skip them without reading the sentence. Also `lekken` (5) and `bloeien` (7) ride along with `smelten`.
- Other B1 words are also at the cap of 7 (not proposed here): saus, schroeven, maaien, plukken, vouwen, kluis, mand, glad, kaars, schillen, zaaien, helm,
  stekker, printer, oplader, zeep, steil, uitzicht, poster, alarm, oogsten, wang, verkoudheid, overtreden, erfelijk, ambassade, stempel, telefonisch, ondiep,
  opzeggen, tweedehands, mouw, etiket, slordig, loyaal, mentaliteit, sympathiek, noodzaak, ironisch, volgorde, atletiek, speeltuin, elegant, knap, abstract,
  kaal, krap, schattig, transparant, informeel, consequent, strikt, voorspelbaar, realistisch, onzichtbaar, betrappen. A second pass can take them if the owner wants.

## Proposal: 16 rows, trio swapped as a block

After the swaps each of the eight named words is used 2 or 3 times (schuin, vochtig, bewolkt, smelten, bonus, vacature, bijlage 3; deadline 2); `lekken` 1, `bloeien` 3.
The replacements are A1 to B1 words, with the same part of speech and (nouns) the same article as the answer, none appears in its own sentence, and each is used at most once as a B1 distractor after the swap.
Checked by a script over the whole file (part of speech, article, level, in-sentence, duplicates, cap): no problem found.

Judged by meaning, not by script: every replacement is wrong in its sentence. The adjective swaps use colours and shapes (the rows are about work, a person or money); the noun swaps use unrelated de-words; the verb swaps use sports and hobbies.
Replacements like `kopie`, `instructie` for `fotograaf` are weaker as plain nonsense than the old set; the owner may prefer to keep a row and only swap one word. All 16 are `style`, none is `wrong`.

## For the owner

Nothing is needed now. Accept or drop the sheet in a later batch; a 1-hour fit read of 16 rows would be enough. These rows are `reviewed: true` today, so a changed distractor should go through the normal fit check before the owner sees it.
