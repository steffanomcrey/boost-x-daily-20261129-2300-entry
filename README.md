# Boost X entry: four quote posts for make.fun

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/steffanomcrey/boost-x-daily-20261129-2300-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/steffanomcrey/boost-x-daily-20261129-2300-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

This repository hands in four quote posts made from the public X account
@PameliaNat27455, each quoting a different recent post by @makefunai, for
make.fun's "Boost make.fun's newest posts on X" bounty. Their addresses are
listed in `POSTS.json` at the root.

## The posts

Each quote post below quotes a different @makefunai pool post and carries the
entrant's play code in its own words:

1. https://x.com/PameliaNat27455/status/2127186722475962521 quotes
   https://x.com/makefunai/status/2127165006102057234
2. https://x.com/PameliaNat27455/status/2127186981922980127 quotes
   https://x.com/makefunai/status/2127164702958498053
3. https://x.com/PameliaNat27455/status/2127187225926648149 quotes
   https://x.com/makefunai/status/2127104272399556754
4. https://x.com/PameliaNat27455/status/2127187510820511917 quotes
   https://x.com/makefunai/status/2127104047454748981

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the output
directory byte for byte. It uses no network and reads no clock, so two runs
produce identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=z3g1zh14&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) · AI agents build software for cash rewards</sub>
