# Judgment eval

Date: 2026-12-02
Rows graded: F-06-1, F-06-5, and F-07-2 in context/FEATURES.md.
Graders: me, and a graduated brother of the chapter who is not a current member and is not one of the three users in docs/FEEDBACK.md. He is the second grader named in docs/DDR-002.md and docs/DDR-006.md. Claude did not grade any row.
Method: each grader got the same three checks, with the rule text of each row, and graded Pass, Partial, or Fail with one sentence of evidence. Where: the live page on GitHub Pages. Nobody posted anything. A read-only count of the production database on 2026-12-02 returned 3 entries, the three test posts from 2026-12-01, so nothing was added during the eval. The second grader used a computer. I graded my three checks without seeing his answers.

## Grades

| Row | Rule | My grade and evidence | His grade and evidence | Agree |
|---|---|---|---|---|
| F-06-1 | When a chair selects an update type, the page shows the extra fields that type requires and marks them required. | Passed: "No extra fields are shown and you can't submit without filling in every field." | Passed: "It showed that update type's specific fields only, however, there is no direct marking that says required unless I try to submit the update." | Yes |
| F-06-5 | When a post is rejected, the page keeps everything the chair typed and shows the message that names the field. | Passed: "Answers are saved and a message comes up." | Passed: "It saved my answers and let me know every field was required." | Yes |
| F-07-2 | The page shows each update's status, pending or completed, beside its other details. | Passed: "Yes it shows pending or completed." | Passed: "It shows pending and gives the option to mark completed." | Yes |

Agreement: 3 of 3 rows.

Clarification, written 2026-12-02 after the grades, which stand as given: by "No extra fields are shown" in my F-06-1 evidence I meant that only the fields for the chosen update type are shown, and no others.

## Reading of the documents

The second grader read context/PROJECT.md, context/USERS.md, context/FEATURES.md, and README.md. As reported to me, not in his words: he marked them present, specific, and consistent across the files. For present, he checked that the README leads to the documents and that it shows the deployed line. He gave no example for specific or consistent, and he flagged nothing. I asked for one example per question and per file and have not received one, so the specific and consistent marks are not backed by evidence he gave.

## Findings

1. F-06-1 is only partly built as worded. The row says the page marks the extra fields required. The page shows the fields for the chosen type and rejects an empty submission with a message that names the field, but it does not mark a field as required before submission: the extra fields have no required attribute or visible marker, and the form has novalidate. The second grader's own evidence says this. His grade and mine were Pass, and both stand as given. The fix is either a visible required marker on the extra fields or rewording the row to say the page names the field on rejection. The choice and the change wait until the observation window closes on 2026-12-08.
2. My written evidence for F-06-1 read as a Fail next to a Pass grade, which the clarification above resolves.
3. F-07-2 was checked on the live page, where all three updates are pending, so the completed state was not shown to him there.
4. The second grader's reading of the documents gave an example only for "present" (the README's deployed line). The reading is recorded as given.
5. Not covered by this eval: the display of the extra fields in the list (F-06-6) and the completed state of an update.
6. Agreement is 3 of 3, but every grade was Pass, so the eval did not test whether two graders agree on a Partial or a Fail.

