[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/binasalama12/black-friday-deal-finder-01-w9/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/binasalama12/black-friday-deal-finder-01-w9/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Price Command — Black Friday price command

A dark command board tracking 80 verified Black Friday prices across 7 stores, with a signal and evidence line on every row.

Retailers run Black Friday like an information war: anchor prices, doorbusters that are cheaper next door, "list prices" nothing ever sells at. Price Command is the other side's board. A scrolling ticker leads with the ten deepest drops; every contact on the board carries a signal — NEW LOW, STRONG, ROUTINE or INFLATED — and the evidence that earned it, including cross-store intercepts where the same product is tracked at two, three or four stores at once. Four contacts are flagged INFLATED: their "was" prices are anchors, and the board marks them hostile instead of amplifying them. All prices were read at the stores or at deal sources naming the store during Black Friday week; the board states when and where each price was read.

## Stack

Static HTML, CSS and vanilla JavaScript — no build step, no framework, no network calls at runtime (the ticker is pure CSS over baked-in data). Deal rows live in `app/data.js`; `main.ts` (Node 22) copies the board and its screenshots into the harness output directory and writes the review dossier.

## Highlights

- 80 real deals from 7 stores (Amazon, Walmart, Best Buy, Target, Newegg, Samsung, Kohl's) across 7 categories, each with product, store, link, sale price, usual price and discount.
- A live-style ticker of the ten deepest percentage drops, computed from the data on load.
- A signal on every row — NEW LOW / STRONG / ROUTINE / INFLATED — with a one-line evidence note; cross-store price intercepts are printed on the cards themselves.
- Full working search, category (sector) chips, store and signal filters, a minimum-drop slider and five sort orders.
- Command stats computed from the data: deals on board, new-low signals, deepest drop, total tracked savings. Fully responsive down to a 390px phone.

## Try it

- Watch the ticker: the −71% contact is a robot vacuum at Walmart; find its row and read the evidence.
- Search "Galaxy Watch 8" to see the same watch tracked at Samsung, Amazon, Best Buy and Walmart.
- Filter signals to INFLATED to inspect the four hostile anchors.
- Sort by SAVING $ to rank the board by absolute dollars instead of percentages.
