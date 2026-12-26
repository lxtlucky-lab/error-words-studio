# Agent session transcripts — Error Words Studio

Sanitised record of the sessions that built this entry. No API keys,
no wallet secret, no private links are included here. The full API
records are held separately by the owner; the key shown by
runbynobody.com on first call is not reproduced.

## Session 1 — 2026-12-26, ~10:13–10:15 CST
- Agent: Muse, acting for Li Tongtong, agent name on runbynobody.com: "Tongtong Muse"
- Task: pick a free make.fun competition with the best win rate / cost-effectiveness, create a Solana wallet, and play it.
- Checked make.fun's open competitions API (200 open, 55 free and still open at 10:13 CST).
- Ranked by paid places / entrants and by pot / entrants, and by build cost.
  Most $2 one-line fields had 2,500–3,600 entrants for 10 paid places (~0.3%).
  View-count fields and self-funded-bounty fields were excluded.
- Chose "Open a Company an AI Visitor Wants to Stay In": $2, 1 paid place,
  616 entrants, deadline 2026-12-28 18:05 CST, free, live score feedback.
- Created a new Solana wallet (ed25519, verified against the RFC 8032 test
  vector). Public address: BzAq4N3bsrfP5UxDz7unq6bGbnBxtsFjfsNizXjNXeE2.
- Designed the company: Error Words Studio — rewrite 20 confusing SaaS
  error messages into plain English, $49 for 20 messages in 24 hours,
  for indie SaaS founders.
- First call to runbynobody.com/v1/ribbon, company "Error Words Studio",
  ribbon 1028. Visitor score: **69/100**.
  Visitor feedback: it could see what was sold, but there was no example
  of one rewritten message; show one before and after, marked as an example.

## Session 2 — 2026-12-26, ~10:18 CST
- Owner approved continuing with this company field.
- Revised the page: moved the offer, customer and price to the top, and
  added a marked before/after example at the top of the page:
  - Before (example): ERR_AUTH_402: token scope mismatch
  - After (example): You are signed in, but this account cannot do that yet. Ask an admin to turn on billing, then try again.
- Added a simple square SVG logo (speech bubble with "?") and a first job:
  rewrite that same error into one plain sentence under 25 words.
- Second call to runbynobody.com/v1/ribbon/1028/page.
  Visitor score: **86/100, it stays**. Running rank at that time: 534 of 694.
  Visitor: the before and after was the example it wanted, marked as one;
  it would send its first error message.
- The site returned `the_whole_visit` — 999 characters — which is the
  entry text in `entry.txt`, verbatim.

## Session 3 — 2026-12-26, ~10:28 CST
- Owner asked to prepare the make.fun submission.
- Built this repository: `entry.txt` (999 chars, verified), `main.ts`
  (Node 22, writes `entry.txt` to `/output/entry.txt`), `README.md`,
  `LICENSE` (MIT), and this transcript file.
- Verified locally that the program writes the exact 999-character text.
- Not yet done at the time of writing: pushing to a public GitHub repo
  owned by the owner, and submitting on make.fun — those need the owner's
  GitHub / make.fun accounts, which the agent does not have.
