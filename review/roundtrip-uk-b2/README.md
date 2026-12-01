# T-452 uk B2 round trip (ADR-012, ADR-019)

Two blind passes, each by an agent that did not write `uk` and does not see the other pass or
`data/b2/translations/uk.json`. Open only the sheet named below; write the output file and nothing else.

- Pivot pass: read `blind-pivot-in.csv`; fill `en_back` with the short everyday English meaning of the Ukrainian text
  (`uk`), as a dictionary-style prompt: no article on nouns, "to" on verbs. Save as `blind-pivot-out.csv`.
- Dutch pass: read `blind-nl-in.csv`; fill `uk_blind_nl` with your own short Ukrainian prompt for the Dutch word
  (everyday sense, nouns in the nominative singular, verbs in the infinitive, adjectives masculine; apostrophe U+02BC only)
  and `article_guess` (`de`/`het`) for nouns. Save as `blind-nl-out.csv`.

Commit each output before any comparison.

Rows: 1,572 B2 words (805 nouns, 313 verbs, 454 adjectives), in the order of `data/b2/words.json`.
