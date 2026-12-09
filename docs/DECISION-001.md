# DECISION-001: Keep the posting page as the chapter's official channel, change it, or take it down

## Committed before the evidence (2026-11-27)

Dating: written on 2026-11-27, before any deployment. The page has not been deployed and no real user has used it. The commit timestamp is the proof.

Default action: Deploy the page as built (F-01/F-02, F-06, and F-07), keep it live through December 14, and ask the three observed users to post time-sensitive updates through it alongside the group chat, which it does not replace (non-goals in context/FEATURES.md). This is cheap and reversible: taking the page down is one change, and the chat stays in place the whole time.

Owner and deadline: Prince Muteteke. The evidence is read and the decision resolved by December 9. If the launch slips past December 2, the 7-day window runs past December 9, and I move the deadline with a dated note in this file.

Evidence that would change it:
- Outcome: updates posted through the tool in the first 7 days after the first real post, counted by a query in evals/queries/. The production database is cleared before launch, so test rows do not count.
- Threshold: at least 3 updates posted. Also 0 missed or wrong time-sensitive updates reported by the three observed users from their first session through December 9, counted in docs/FEEDBACK.md. The baseline is 3 incidents named in the INT-01 and INT-02 interviews.
- Guardrail: the median time for the observed chair to post one complete update of each type (three posts) stays at 2 minutes or less. If it is higher, I stop and revise the form before adding anything.

What each result would mean, committed now so I cannot move it later:
- Threshold met and guardrail holds: ship. Keep the page live.
- Fewer than 3 updates but the guardrail holds: iterate. Ask each user why they did not post, and change what they name, before touching F-06.
- Guardrail fails: iterate on the form. Reduce the required fields for the type that took longest, and record the change as a new ADR.
- Two or more of the three users say they would use the group chat instead: stop. Take the page down and record why.

## Resolved beneath
Resolved 2026-12-09, after the observation window closed on 2026-12-08.

Result (n = 3 observed users):
- Updates posted in the first 7 days: 3. All three were posted by the observed users in their sessions on 2026-12-01. None were posted after that. The first row in the production database is a real post, so no test rows were counted.
- Missed or wrong time-sensitive updates reported by the three users: ___ (count from docs/FEEDBACK.md)
- Median time for the observed chair to post one update of each type: 1:16, under the 2-minute guardrail.
- Users who said they would use the group chat instead: 3 of 3.

Decision: stop. The threshold was met and the guardrail held, which says ship. All three users said they would use the group chat instead, which says stop. I am following the stop rule because the three posts were made in sessions I asked for, no one posted after 2026-12-01, and all three users preferred the chat.

Action: the page was taken down on 2026-12-09. The repository, docs/FEEDBACK.md, and docs/img stay. The Cloudflare Worker and its database stay deployed through grading, and I will delete them after that. I chose not to delete them first because deletion cannot be undone and the graders may check the deployed Worker. While the page is down the Worker still accepts posts from anyone with its address, and I accept that risk for the grading period.

Reversal trigger: I would put it back up if I add assigned tasks and a login, and the chapter's officers say they would use it instead of the group chat.