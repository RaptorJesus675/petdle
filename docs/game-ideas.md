# Petdle: new daily game ideas (ideas only, no files changed in the repo)

Context: the existing games pay coins (Odds On), food (Snackword) and toys + soap (Fetch). Every game also pays 10 coins + XP, and finishing all of them pays +25.
Gaps: **energy** (only Bubble tea and Spa day give any), **cosmetics outside the three exclusives**, **rooms**, **pet-store / shop discounts**, and nothing that rewards a specific pet.
Helpers to reuse: `daily(salt,k)` for seeded puzzles, `grant({coins,xp,items,cosm})`, `rewardCard`, `gameFinished`, `copyText`.

Legend: 🌍 = seeded (same puzzle for everyone that day) · 🎲 = per-player luck

---

## Word

### 1. Pawprints 🌍 — word ladder
Change one letter at a time to get from today's start word to today's goal word (e.g. FETCH → … → BONES) in a set number of steps. Par is the shortest path; going over par still finishes.
- **Rewards:** energy items (new *Nap mat* 🛏️ +30 Energy, *Espresso biscuit* ☕ +15 Energy +5 Food). At par: exclusive *Sleep mask* hat.
- **Build:** medium. Reuse the Snackword `WORDS` list; precompute daily start/goal pairs with a BFS at build time (or at load time — the list is small) so every pair is solvable.
- **Share:** `Pawprints · Dec 9 · 4/4 (par) 🐾🐾🐾🐾🦴`

### 2. Litter Box 🌍 — anagram tray
Seven letter tiles; find as many words of 3+ letters as you can, plus the one 7-letter "big scoop". Fixed number of minutes, or no timer with a "done" button.
- **Rewards:** soap and care items by points tier; finding the 7-letter word pays *Shampoo* + XP.
- **Build:** medium. Needs a bigger embedded word list (3–7 letters, ~5–8k words, ≈40 KB) for checking answers.
- **Share:** `Litter Box · 23 words · 🟩🟩🟩🟨⬜ · big scoop ✅`

### 3. Name Tag 🌍 — guess a pet name from emoji clues
A pet name or pet-ish phrase (e.g. "Sir Waffles") is shown as 3–4 emoji clues, revealed one at a time; fewer clues used = bigger prize.
- **Rewards:** cosmetics: a rotating shop hat/accessory for 1 clue, a coupon (see #14) for 2.
- **Build:** easy, but needs a hand-written list of ~100–200 clue sets (the writing is the work).
- **Share:** `Name Tag · solved on clue 2/4 🏷️🟩⬜⬜`

---

## Number / logic

### 4. Treat Scale 🌍 — balance puzzle
Five treats have hidden weights. Each turn, put some treats on a two-pan scale and see which side is heavier; work out the full order, lightest to heaviest, in as few weighings as you can.
- **Rewards:** food sized to how efficient you were (fewer weighings → *Ramen*/*Burger*). Perfect: exclusive *Chef* apron accessory.
- **Build:** medium. Pure logic, no data; just needs the scale UI and a check for the submitted order.
- **Share:** `Treat Scale · 6 weighings ⚖️⚖️⚖️⚖️⚖️⚖️ ✅`

### 5. Kennel Rows 🌍 — small logic grid
A 5×5 grid where you place 5 pets so each row, column and coloured "yard" has exactly one, and no two pets touch (a star-battle style puzzle). Timed for bragging rights only.
- **Rewards:** XP-heavy (e.g. 60 XP, more if solved fast) plus a "fresh room" item. Seven days in a row: exclusive *Doghouse* room.
- **Build:** hard-ish. Generating puzzles with exactly one solution needs a solver; easier to precompute ~365 puzzles with a script and embed them (~15 KB).
- **Share:** `Kennel Rows · 1:42 🟪🟪🟨🟩🟦`

### 6. Coin Purse 🌍 — make change
Hit today's target total exactly with the fewest coins from an odd set of coin values (e.g. 3, 7, 11, 20) shown on screen. Three targets a day, each one harder.
- **Rewards:** coupons for the pet store / shop (5% / 10% / 15% off one purchase) instead of coins, so the economy doesn't inflate.
- **Build:** easy. Optimal answers come from a small dynamic-programming check.
- **Share:** `Coin Purse · 🟢🟢🟡 (1 over par)`

---

## Luck (per-player)

### 7. Egg Hatchery 🎲 — pick an egg
Three eggs with slightly different speckle patterns; pick one and it hatches into a prize. You can "candle" one egg first to see a hint.
- **Rewards:** a new **Stardust** ✨ currency (1–5 a day) spent only on rare cosmetics or on rerolling a pet's colour. Very rarely a free pet-store voucher for a species you don't own.
- **Build:** easy. Needs a `S.dust` field and a small shop tab for Stardust.
- **Share:** `Egg Hatchery · 🥚🥚🐣 → ✨✨✨`

### 8. Claw Crane 🎲 — timing-based prize pick
A claw moves back and forth over a pile of plushies; tap to drop. Where it lands picks the prize, but it is partly skill (timing) and partly luck (the claw slips).
- **Rewards:** toys and pet-store cosmetics (hats/accessories already sold in the shop, so you can win one early); jackpot = exclusive *Claw-machine* plushie hat.
- **Build:** medium. A canvas or CSS animation plus slip odds.
- **Share:** `Claw Crane · 🧸 grabbed (slipped 1×)`

---

## Quick reflex / memory

### 9. Copycat 🌍 — repeat the sequence
Your pet does a growing sequence of tricks (sit, spin, jump, wave), each with its own colour and sound; repeat it back. Everyone gets the same sequence that day; score = longest run.
- **Rewards:** energy (it's "training": your pet rests afterward) plus XP scaled by length. Run of 12+: exclusive *Whistle* accessory.
- **Build:** easy. Uses the existing `tone()` sound helper; nothing new needed.
- **Share:** `Copycat · 11 tricks 🟥🟦🟨🟩🟥🟦🟨🟩🟥🟦🟨`

### 10. Peekaboo 🌍 — memory pairs
A 4×4 grid of face-down cards showing items from the shop catalog; match the pairs in as few flips as possible. Same layout for everyone.
- **Rewards:** you keep one of each matched pair you made within par (mostly cheap food/toys, capped by value), so the prize *is* the board.
- **Build:** easy. The cards come from `ITEMS` emoji.
- **Share:** `Peekaboo · 22 flips (par 20) 🃏`

### 11. Zoomies 🎲 — tap the pet
For 20 seconds your pet zips around the screen; tap it as many times as you can while avoiding the poops that appear. Short and fun but per-player (the score depends on reflexes, not a shared puzzle).
- **Rewards:** a fun boost given right to the active pet plus XP; scores above 30 give a *Frisbee*.
- **Build:** easy–medium. Reuse the pet SVG drawing from `pet.js`; rate-limit taps so autoclickers don't help.
- **Share:** `Zoomies · 34 taps 💨💨💨 · 0 poops 💩`

---

## Pet-themed

### 12. Shadow Show 🌍 — guess the species from its silhouette
Today's pet is shown as a black shape wearing a random hat or accessory as a distraction; each wrong guess reveals more (colour, eyes, then the perk text). Covers the 11 species plus future ones.
- **Rewards:** a **species token** for the day's pet: collect 5 of a species to get it at half price in the pet store (a discount, not free coins). Guess first try: exclusive *Spyglass* monocle.
- **Build:** easy. Render the existing species SVG with `fill:#000`; it needs a token count and a pet-store price check. Only 11 species, so with a seeded shuffle repeats come up about every 1½ weeks — fine, since the hat and pose change.
- **Share:** `Shadow Show · 🌑🌗🌕 2/4`

### 13. Pet Doctor 🌍 — diagnose a pet from its symptoms
A sick pet arrives with three clues (e.g. "sneezing", "tummy rumbles", "won't play") and you choose a care plan from cards (food, rest, bath, toy, medicine) with limited moves. Each card changes the hidden needs; the goal is to get every bar to green.
- **Rewards:** new *Medicine* 💊 and *Vitamin* 🍬 items, which restore all needs a little (rare: useful after being away for a weekend). Perfect plan: exclusive *Nurse cap*.
- **Build:** medium. ~30 hand-written cases; adding medicine items to `ITEMS` and the care screen.
- **Share:** `Pet Doctor · 💊🛁😴 cured in 3 ✅`

### 14. Show Day 🌍 — judge the pet show
Four pets in outfits are shown with one hidden judging rule for the day (e.g. "points for a hat whose colour matches the room", "taller hats win"). Rank them, see your score, then get one more chance with a hint.
- **Rewards:** **shop coupons** (one-time % off a cosmetic) and a ribbon accessory per placement (gold/silver/bronze ribbons as exclusives over time).
- **Build:** medium. A rule list plus random outfit generation from `COSM`; it builds on the existing pet drawing and is the most "pet game" of the set.
- **Share:** `Show Day · 🥇🥈🥉4️⃣ (3/4 right)`

### 15. Daily Walk 🎲 — choose a route
A short choose-your-path walk: three forks, each with two icons (park, puddle, market, alley) and a hint about what is there. Each pick can find items, give an encounter, or cost energy.
- **Rewards:** random mix weighted toward energy items and *rooms* (rare finds unlock a cheap room like *Park bench*). It's the only game that costs your pet energy, so it ties into care.
- **Build:** easy–medium. A table of ~20 encounters; no shared puzzle.
- **Share:** `Daily Walk · 🌳➡️💧➡️🛒 found 🪁`

---

## Top 3 to build first

1. **Shadow Show** — the most "Petdle" game possible: it uses the species art you already have, takes very little code, and its species tokens give the pet store something to work toward without adding coins.
2. **Copycat** — fills the biggest gap (energy rewards, and no reflex/memory game yet), is quick to play next to the slower puzzles, and only needs the existing sound and drawing helpers.
3. **Coin Purse** — a cheap number puzzle that adds coupons as a reward type, which keeps the ~60-coins-a-day budget intact while still making the shop feel more affordable.

Next tier: Pet Doctor (great theme, needs writing), Pawprints (reuses the word list).

Economy notes: every new game pays 10 coins + XP by default, so adding three games adds ~30 coins/day plus the all-games bonus getting harder. Consider trimming the base coins to 5 for new games, or paying them in the new reward type instead.
