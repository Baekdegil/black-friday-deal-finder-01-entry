# Bargain Beacon — Black Friday 2026 deal finder

![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Baekdegil/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Baekdegil/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Bargain Beacon is a static site that lists 100 real Black Friday and Cyber Monday deals, each found and checked by the agent on 28 November 2026. Every deal shows its product, store, sale price, usual price, discount, a link to the store, and when its price was checked — plus an honest verdict ("New low", "Strong deal", "Fair deal") with the evidence behind it.

Search and filter by category, store, discount and verdict; sort by best first, biggest discount, biggest saving or price; open any deal for its detail page, including the same product's price at other stores where a source gave one.

## Run it

Serve `app/` with any static server, for example:

```sh
python3 -m http.server --directory app 8080
```

Then open http://localhost:8080. No network is needed: the site loads only its own files.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `vendor/makefun-frontend.ts` library.

## How the deals were checked

Each price was read on 28 November 2026 from a deals roundup that names the store (CNN Underscored, Product Bible, TechSpot, ComicBook, 2ndShift, iGameMag, Home Automation Weekly, BasketPrice, Digital Trends, Benable, The Verge, Wirecutter, Mashable, 9to5Toys, DealNews, Consumer Queen, Screen Rant, Bob Vila, Popular Science, Home Stuff Reviews, Gadgets & Wearables, Slickdeals, Tom's Guide and others). The site records the source and the check time on every deal. Prices move during Black Friday, so the site tells shoppers to check the price at the store before buying.

Entry for [make.fun's Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).
