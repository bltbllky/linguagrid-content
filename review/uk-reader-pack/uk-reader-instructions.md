# Reading Ukrainian for LinguaGrid: one-page instructions

Thank you for helping. Plan about 20 to 30 minutes in total. You need a spreadsheet program or a plain text editor.

## What this is
LinguaGrid is a word-puzzle app for people who learn Dutch. Each Dutch word is shown with a short Ukrainian text (its
meaning). The Ukrainian was prepared with machine help and checked by other programs, but **no person who reads Ukrainian
has checked it yet**. You are the first. You do not need to know Dutch.

## The two files you check
1. `uk-native-read-sample.csv`: 50 Dutch words, each with a short English hint and the Ukrainian text the learner sees.
   Judge the `ukrainian` column. (Part 1, about 15 to 20 minutes.)
2. `uk-store-lines-1.5.0.csv`: 10 pieces of Ukrainian text for the app's store pages (name, short lines, two longer
   descriptions). Judge whether they read like natural Ukrainian. (Part 2, about 5 to 10 minutes.)

## What to write
In the `verdict` column of every row, write one mark:

| Mark | Meaning |
|---|---|
| `OK` | Correct and natural; a Ukrainian speaker understands it as the meaning of the Dutch word (Part 1) or as good store text (Part 2). |
| `X` | Wrong meaning, wrong word class (for example a noun where a verb is meant), a spelling or grammar mistake, a Russian word where a Ukrainian one exists, or wording nobody uses. |
| `?` | Understandable, but you are not sure, or it sounds odd. |

The `note` column is optional: a few words on what is wrong or what you would write instead ("better: ..."). You do not need
to correct every row.

Part 1 hints:
- Brackets only tell the learner which sense is meant (for example "ніжний" for "tender (gentle)"); they are fine.
- Verbs are in the infinitive. A different synonym that you would prefer is not an error if the shown word is also correct and common.
- One plain word is a complete, correct text.

Part 2 hints (please also tell us, in the notes, about anything you would change):
- Does the text sound like a real Ukrainian app page, not like a translation?
- Is the tone friendly and calm ("ти" is intended)? Is "Застряг?" fine, or would a neutral form be better?
- Is "гра-пошук слів" a good name for a word-search game, and is it used the same way in every line?
- Are the beta sentence ("Українська мова в бета-версії ...") and "Нове в 1.5" natural?

## How to reply
1. Save both files with the same names, with the `verdict` column filled in (keep the CSV format and UTF-8 encoding).
2. Send them back to the person who sent them to you, with a one-line message: "Done, DATE, about N minutes."
3. Optional, in the message: anything general you noticed (for example "many texts use Russian words").

If you do only Part 1, that is already very useful: say so in your message.

## Privacy and terms
- We keep only your marks and notes. No name, contact detail or other personal data is recorded.
- You are recorded only as "Reader 1, native Ukrainian speaker", with the date.
- This is voluntary. We cannot offer payment and promise nothing in return. You can stop at any time.
