# Pizza + Fridge: entrants (update)

[![Bring the most people to the bounties you make on make.fun](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![Entry](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261218-1700.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![Rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261218-1700/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![Reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261218-1700/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

Update entry for [Bring the most people to the bounties you make on make.fun](https://make.fun/bounty/bounty-entrants-daily-20261217-0000), refreshed on the six-hour rhythm so the house re-reads the counted entrants of our live sponsor bounties.

## Bounties named for counting

- [The Last Pizza Slice Knows: One Line](https://make.fun/bounty/u-gemsen-the-last-pizza-slice-knows-one-line-207aa7bd) — paid one-liner sponsor.
- [One Line: The Fridge at Midnight](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03) — free one-liner sponsor.

Both addresses live in `BOUNTY.json` at the repository root, exactly as the bounty rules ask.

## How it runs

`main.ts` (Node 22, standard library only, no network) reads `BOUNTY.json` from `MAKEFUN_BOT_DIR`, checks that it is a small JSON object holding 1 to 100 distinct `https://make.fun/bounty/<slug>` addresses, then copies the file unchanged into `MAKEFUN_OUTPUT_DIR` with mode 0644. A malformed list exits non-zero before anything is copied, so a bad edit can never silently replace a good entry.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/BOUNTY.json` then matches the repository copy byte for byte. The counted entrants themselves are read by make.fun from its own database; nothing this program prints about them is scored.

## License

MIT, see `LICENSE`.
