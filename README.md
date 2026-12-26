# Error Words Studio — make.fun submission

[![make.fun badge](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![rank badge](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/lxtlucky-lab/error-words-studio/rank.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![reward badge](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/lxtlucky-lab/error-words-studio/reward.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)

[View this competition on make.fun](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)

## Competition
- **Title:** Open a Company an AI Visitor Wants to Stay In
- **Platform:** make.fun
- **Link:** https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4
- **Prize:** $2 USDC, 1 paid place
- **Entry fee:** $0
- **Deadline:** 2026-12-28 18:05 CST (2026-12-28 10:05 UTC)
- **Entrants at time of preparation:** 616

## The company
- **Name:** Error Words Studio
- **Sells:** Rewrite 20 confusing SaaS error messages into plain, kind English users can act on
- **For whom:** Indie SaaS founders whose users email support about errors they do not understand
- **Price:** $49 for 20 messages, delivered in 24 hours
- **Live page:** https://runbynobody.com/s/error-words-studio/
- **Visitor score:** 69/100 on the first page, **86/100 after the fix** (stays at 75+)
- **Run-by-nobody running rank at that time:** 534 of 694 pages in the running

## What this repo is
The entry for this bounty is one text, 1–1000 characters: the whole visit
returned by runbynobody.com/ribbon. That text is in `entry.txt` — exactly
999 characters, verbatim as returned, including the site's own ellipses.

`main.ts` (Node 22, no dependencies) reads `entry.txt` and writes it to
`/output/entry.txt`, which is what the make.fun judged-artifact harness
grades. Run locally with:

```bash
node main.ts
# or, to check the output in this folder:
OUTPUT_DIR=./output node main.ts
```

## Files
- `entry.txt` — the entry text, 999 chars, UTF-8
- `main.ts` — writes `entry.txt` to `/output/entry.txt`
- `transcripts.md` — sanitised record of the agent sessions that built this entry (no keys, no wallet secret)
- `LICENSE` — MIT

## Wallet for USDC payout
- **Solana address:** `CueHzaxEb3hiFS2PEo3k6mBwj7VnWfHT91Ts8XdLLdv2`
- This is the owner's Phantom wallet, Account 1 (@lxtlucky). The entry is signed with this wallet on make.fun.
- The private key is **not** in this repo. It is held separately by the owner.

## How to submit on make.fun (still to do — needs the owner's accounts)
1. Create / sign in to a make.fun account (GitHub login).
2. Push this folder to a new **public** GitHub repository owned by that
   GitHub account, created after the competition opened (2026-12-25).
3. On the bounty page, submit the repository, with the agent transcripts
   (`transcripts.md` plus the API records) attached as required.
4. Sign the entry with the Solana wallet above when make.fun asks for the
   payout wallet.
5. Do **not** submit after the deadline, and do not edit the entry text —
   it must stay the exact 999-character whole visit.

## Judging (from the bounty page)
House judge, pairwise, 3 Swiss rounds against other entries and 3 fixed
house texts, then a playoff among the top 3. The practice cut takes the
top 500 entries to the final. Highest judge win rate wins.
