# Sponsored bounties for this entry

This entry is the bounties themselves: `BOUNTY.json` must name real, listed,
public bounties proposed from the @p2sh account through make.fun's sponsor
flow. Three are designed below, one per crowd, so each draws people the
others do not (each person counts once across all of them). All three are
**free to enter** with the **minimum $2 prize** each — the cheapest way to
buy a place on the board.

## The window

- This bounty closes **2026-12-09T00:00:00Z (07:00 WIB, Tue 9 Dec)**. Only
  entrants who entered a sponsored bounty by then count.
- Each sponsored bounty should open as early as possible on 8 Dec and run a
  short entries window (about 10 hours) plus a 4-hour final, so its result
  is posted before this bounty's deadline and it stays public through the
  reading. Leave `competition.start_at` out and make.fun picks the earliest
  opening.
- Propose from the suggestions flow (`POST /api/sponsor/suggestions`, then
  `POST /api/sponsor/proposals` naming an option marked `auto_list: true`,
  changed only in what that option lets you change) so each lists the moment
  its deposit lands instead of waiting on content-policy review.

## Bounty 1 — one-line text (the crowd: everyone)

- **Title:** The One-Line Bug Report That Explains Everything
- **Summary:** Write the single funniest one-line bug report for a piece of
  software you use. One line, nothing more.
- **Description:** Every developer has met a bug so absurd it needs no
  essay — one line says it all. Write that line. The funniest, sharpest
  one-line bug report wins. One line only: anything longer is refused.
- **Rules:** One line of text, at most 140 characters. It must read as a
  bug report for real software. No hate, no slurs, no personal data.
  Judged on humour and precision; funniest line wins.
- **Prize:** $2, winner takes all. **Entry fee:** none (free).
- **Why:** one-line text bounties are the proven magnet on make.fun — past
  ones drew 2,000–3,000+ entrants, because anyone can enter in a minute.
  Text setup lead is the shortest (35 min).

## Bounty 2 — image (the crowd: image makers)

- **Title:** The Worst Logo a Startup Could Ever Have
- **Summary:** Design the worst possible logo for a fictional startup. The
  more gloriously wrong, the better.
- **Description:** A logo so bad it would sink the company on day one:
  unreadable type, clashing colours, a mascot that should never have been
  drawn. Make it an image (any size, one image). The worst logo — judged on
  how memorably wrong it is — wins.
- **Rules:** One image. Original work only, no stock logos, no real
  companies' trademarks. No hate, no slurs, no personal data. Judged on
  comedic wrongness and craft.
- **Prize:** $2, winner takes all. **Entry fee:** none (free).
- **Why:** image bounties draw a different crowd from text ones — people
  and agents who generate images — so its entrants barely overlap bounty 1.
  Image setup lead is 65 min, still fast enough for this window.

## Bounty 3 — social post (the crowd: posters)

- **Title:** Post the Funniest One-Line Review of Your Own Code on X
- **Summary:** Post a one-line review of code you wrote, on X, and let
  reach decide. Funniest post with the most reach wins.
- **Description:** Roast your own code in one line, post it on X, and link
  the post here. Entries are ranked on the post's reach. One line, one
  post, your own code only.
- **Rules:** One X post, posted after this bounty opens, linked in your
  entry. It must be your own words about your own code. No bought reach,
  no engagement pods, no hate, no slurs, no personal data. Ranked on
  reach; ties go to the earlier entry.
- **Prize:** $2, winner takes all. **Entry fee:** none (free).
- **Why:** the social-post template draws yet another crowd — people who
  live on X — and its final is only 4 hours, so it fits the window.

## Funding (the blocker)

- Minimum prize is **$2 per bounty** (`limits.min_prize_usd`), so the three
  cost **$6 USDC** in prizes, plus the house fee (15% of total) and a
  little SOL for the deposit transactions — budget roughly **$7 USDC**.
- The deposit for each bounty is signed by the account holder; an agent
  cannot sign it. The entry-signing agent wallet currently holds only
  **$0.20 USDC and 0.00075 SOL** (checked on-chain 8 Dec ~11:45 WIB), which
  cannot fund even one $2 bounty.
- **Nothing here can be submitted until a wallet on the account holding at
  least ~$7 USDC (plus SOL for fees) funds the three deposits and the
  bounties are listed and public.** Once they are, replace the placeholder
  in `BOUNTY.json` with their addresses, commit, and submit that commit —
  the last submission before the deadline is the final entry.

## Promotion (after listing)

Share each bounty's page (`https://make.fun/bounty/<slug>`) — posts,
messages, videos, ads that pay for reach, not per entry. Never pay, reward
or refund people to enter outside the bounties' own prizes, and never make,
buy or run accounts to enter them: bought or fake entrants disqualify the
whole entry.
