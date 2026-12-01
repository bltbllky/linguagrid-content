# B2 owner rows decided from DeepL (T-164), 2026-12-01

## Method
- **Owner delegation, 2026-12-01 (verbatim):** "bence bunların hepsinde de Deepl den gelen yanıtı baz alabilirsin"
  ("I think you can base all of these on DeepL's answer"). It covers every row of `review/owner-b2-1.md`/`.csv`
  (51 decisions) and `review/owner-b2-2.md`/`.csv` (40-word spot check).
- **Rule applied by the content editor:** each decision takes the option (current text "OK", suggestion "Ö", or own text)
  whose sense matches the DeepL reading in the sheet (the `deepl` columns of `review/roundtrip-b2/result.csv` and
  `review/roundtrip-b2-en/result.csv`). When DeepL's own text is already the prompt of another word, the option with the
  same sense is taken instead (T5, T14, E11, N1).
- **PM caveat:** when DeepL's reading of the bare word is clearly a wrong sense (wrong part of speech, or a homonym not
  related to our en/tr sense), it is not followed; the current text stays (listed below).
- **Questions DeepL cannot answer:** `mt-check` sends the stored article and gives no level. Article questions follow the
  dictionary evidence already in the sheet (A1 keep, T10 de; Wiktionary gives "wederhoor m"). Level-only blocks (L1, L2)
  have no DeepL evidence against the current state, so nothing changes: the words stay in B2 (OK). N5–N7 are different:
  DeepL reads each word as the exact prompt of its B1 twin (tam zamanlı, yaşam tarzı, konut piyasası), which confirms
  the duplicate, so the suggestion (remove from B2) is taken.
- Spot-check readings: `npm run mt-check -- --stage b2 --ids <40 ids>` on 2026-12-01 (raw output git-ignored).

## Counts (batch 1: 51 decisions)
| Outcome | Decisions | Rows |
|---|---|---|
| Followed DeepL | 44 | T1–T9, T11–T19, E2–E5, E7–E16, J1–J4, S2, N1–N7 |
| Kept: DeepL wrong sense | 3 | E1, E6, S1 |
| DeepL silent (article or level); no change or dictionary | 4 | A1 (OK), L1 (OK), L2 (OK), T10 (de) |

Decision values: 20 OK, 28 Ö, 3 own text (T7 "yasa dışı"; J1 TR "amortize etmek", EN OK; J3 TR OK, EN "to register (record)").
Removed from B2: 3 words (N5 voltijds, N6 leefstijl, N7 huizenmarkt). Kept in B2 although the editor suggested removal: 21 words (L1, L2).

## Kept against DeepL (DeepL wrong sense)
| # | Dutch | DeepL | Kept | Reason |
|---|---|---|---|---|
| E1 | de uitvoerder | EN "the contractor" | "executor (of a task)" | Construction sense (site contractor), unrelated to our TR "uygulayıcı" (implementer). |
| E6 | de overspanning | EN "the span" | "overstrain (burnout)" | Homonym: the span of a bridge or arch, not the stress sense of TR "sinir yorgunluğu". |
| S1 | de loverboy | TR "aşk avcısı", EN "the loverboy" | TR "duygusal tuzakçı (fuhuş)", EN "loverboy (pimp)" | Both readings give the English sense (a womaniser or lover), not the Dutch pimp sense; the fit question (remove) has no DeepL evidence, so the word stays. |

## Worth a second look (followed DeepL against the editor's finding)
T3 vakantiegeld (DeepL "tatil parası" kept; the finding says the sense is the holiday allowance), T6 alibi ("suç anı
mazereti" kept), E5 surveillance (false friend kept), J1 afschrijven (TR moves from the debit sense to "amortize etmek"),
J3 aantekenen (EN moves from "to lodge (an appeal)" to "to register (record)"), L1 (16 easy words stay in B2). The owner
can pull any of these back in the merge report.

## Spot check (batch 2): 0 errors in 20 per language
DeepL reading next to our text; "close" is the same sense in other words.

| # | Dutch | Our text | DeepL | Agrees |
|---|---|---|---|---|
| C1 | de afkeuring | onaylamama | reddedilme / the rejection | close (disapproval vs rejection; both senses of afkeuring) |
| C2 | energiek | enerjik | enerjik | yes |
| C3 | het doctoraat | doktora | doktora derecesi | yes |
| C4 | intrekken | geri çekmek (karar) | geri çekmek | yes |
| C5 | machinaal | makineyle yapılan | makineli / by machine | yes |
| C6 | het hersenletsel | beyin hasarı | beyin hasarı | yes |
| C7 | het kapitaal | sermaye | sermaye | yes |
| C8 | bijeenroepen | toplantıya çağırmak | toplamak / to convene | yes |
| C9 | ronselen | devşirmek | işe almak / recruit | yes |
| C10 | afwennen | alışkanlığı bırakmak | alışmak / wean | yes by EN "wean"; the TR "alışmak" is the opposite sense (DeepL wrong) |
| C11 | lusteloos | isteksiz | cansız / listless | close |
| C12 | impulsief | dürtüsel | dürtüsel | yes |
| C13 | de consulent | danışman (kurum) | danışman | yes |
| C14 | de natuurramp | doğal afet | doğal afet | yes |
| C15 | meedogenloos | acımasız | acımasız | yes |
| C16 | de intolerantie | hoşgörüsüzlük | hoşgörüsüzlük | yes |
| C17 | hekelen | yerden yere vurmak | eleştirmek / to criticise | close (ours is the stronger, sharp-criticism sense) |
| C18 | motorisch | motor (hareket) | motor | yes |
| C19 | de forens | işe gidip gelen kişi | işe gidip gelenler | yes |
| C20 | de bewindsvrouw | kadın yönetici (hükümet) | bakan / the minister | close (female member of government) |
| D1 | de zonnecel | solar cell | the solar cell | yes |
| D2 | volstaan | to suffice | be sufficient | yes |
| D3 | de voetnoot | footnote | the footnote | yes |
| D4 | de lobby | lobby | the lobby | yes |
| D5 | het tijdverdrijf | pastime | the pastime | yes |
| D6 | spreiden | to spread (out) | spread | yes |
| D7 | de exporteur | exporter | the exporter | yes |
| D8 | de verspilling | waste (wasting) | the waste | yes |
| D9 | stroomlijnen | to streamline | streamline | yes |
| D10 | volgzaam | docile | docile | yes |
| D11 | het vakgebied | field (of expertise) | the field | yes |
| D12 | nutteloos | useless | useless | yes |
| D13 | de franchise | franchise | the franchise | yes |
| D14 | de petitie | petition | the petition | yes |
| D15 | esthetisch | aesthetic | aesthetic | yes |
| D16 | de onteigening | expropriation | the expropriation | yes |
| D17 | monotoon | monotonous | monotonous | yes |
| D18 | de valsheid | forgery (falsity) | the falsehood / sahtekârlık | close (falsity, forgery) |
| D19 | uitpraten | to talk (it) through | talk it through | yes |
| D20 | vergeefs | futile | in vain | yes |

Turkish articles in Part C (9 nouns) are not read by DeepL; all 9 are the standard articles (de afkeuring, het doctoraat,
het hersenletsel, het kapitaal, de consulent, de natuurramp, de intolerantie, de forens, de bewindsvrouw).
Result: Turkish 0 errors in 20, English 0 errors in 20; no extension; both languages get the round-trip import.
Appended to `review/spot-check-tally.csv` with the note that the check was decided from DeepL.
