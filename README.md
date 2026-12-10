# Petdle

**Play:** https://raptorjesus675.github.io/petdle/

A virtual pet you care for with rewards from daily games. Each game can be played once a day and pays out a different kind of reward; you spend those rewards feeding, entertaining, washing and dressing up your pet.

## Daily games
| Game | How it plays | Rewards |
|---|---|---|
| 🎰 Odds On | Pull a slot lever; six reels land on 000000–999999. Rare patterns (primes, palindromes, 777…) score points. | Coins by roll tier (8–250, about 18 a day on average), +3 per new badge (up to +15 a roll). Epic roll or better: exclusive Lucky clover hat. |
| 🔤 Snackword | Guess the five-letter word in six tries. Same word for everyone each day. | Food: better haul for fewer guesses. Solve in ≤3: exclusive Scholar cap. |
| 🦴 Fetch | Find the bone at a number from 1–500 in 9 digs, with higher/lower and warmth hints. Same for everyone each day. | Toys and soap. Win in ≤5: exclusive Fetch bandana. |
| 🕹️ Claw Crane | A claw slides over six prizes; tap Drop to grab one. Dead centre grips best, the edges often slip. Two drops. Each player gets their own random machine each day. | One toy (Ball to Guitar), or a 🎁 capsule holding an unowned shop hat or accessory (up to 110 coins). About 1 day in 10 the machine has a 🐻 jackpot: grab it for the exclusive Prize plushie hat. Two slips: a consolation Ball. |
| 😴 Nap Timer | Hold the bed to tuck your pet in; the screen goes dark and there's no clock. Let go when you think the target time (2–8 s) has passed. Three naps, same targets for everyone. | Energy treats (new 🥛 Warm milk +30 Energy, Bubble tea) by total error. Under 0.3 s off in total: exclusive Sleep mask. |
| 🫧 Bubble Count | A tub of bubbles shows for 1.6 s, then the curtain closes: guess how many. Five tubs, 5–45 bubbles, same for everyone. Exact = 100, a quarter off = 0. | Soap and bath items by score (out of 500). 450+: exclusive Rubber duck hat. |
| 🌳 Hide & Seek | Treats pop out of a 5×5 garden one at a time, then hide; tap every bush that had one. Rounds of 3–7 treats (25 total), same spots for everyone. | Pet XP (20 + 2 per treat found, up to 70) and a cookie or cake. All 25: exclusive Leaf crown. |
| 🥊 Pet Rumble | Pick one of your pets as champion and battle the day's rival trainer's 3 pets in a row (same rival for everyone). Elements: 🔥 Spark beats 🌱 Sprout beats 💧 Splash beats 🔥 Spark. Moves: Tackle, element move, species signature (2 uses), Guard; 2 snacks heal. Rivals scale to your champion's strength. | 10/25/40/60 coins for 0–3 KOs, a treat, 15 + 15 per KO XP to the champion. Win all 3 with half HP left: exclusive Rumble medal. |
| 🌾 Wild Friends | Three wild pets wander into the meadow (same three for everyone each day): Friendly, Shy and Rare. Pick one; a paw slides along a trust bar and you toss a treat when it's over the ❤️. 3 good tosses befriend it, 3 bad ones scare it off (5 treats). Shyer pets have a smaller heart and a faster paw. About 1 day in 3 the Rare slot is a wild-only find (Lumoth or Aurora Boo). | Take the pet home (rename it) or wave goodbye for 2 berries. 10/15/20 coins by tier, 25 XP, berry + cookie; 5 coins if it runs off. Not on the leaderboards. |

Every game also gives 5+ coins and XP. Finishing all games in a day pays a 25-coin bonus.

## Rare finds
Every daily game has two rare finds, shown on the **Shop → Pet store → Rare finds** shelf (silhouettes until found):
- a 🌟 **variant**: a themed look for an existing species that nobody can buy: its own coat pattern, glow, eye colour and sparkles (`VARIANTS` in `src/species.js`, stored as `pet.variant`);
- a **rare species** found only in that game, with a small perk in that game (`SPECIES[id].rare = game id`).

| Game | Variant | Rare species and perk (works while you own one) |
|---|---|---|
| 🎰 Odds On | Lucky Kitty (clover coat, gold glow) | Tanoo (tanuki): daily roll pays +2 coins per badge hit, up to +8 |
| 🔤 Snackword | Storybook Bunny (letter print) | Hoot (owl): a miss still pays the food for a 6-guess solve |
| 🦴 Fetch | Bonepatch Pup (bone print, paw trail) | Digby (mole): a miss still pays the toys for a 9-dig find |
| 🕹️ Claw Crane | Plushie Cub (patchwork stitches) | Pinchy (crab): 1 extra drop |
| 😴 Nap Timer | Starlit Blobby (starry coat, moon) | Snoozle (sloth): energy treats count you 0.5 s closer |
| 🫧 Bubble Count | Bubbly Froggy (bubble rings) | Puffle (pufferfish): bath items count your score 50 points higher |
| 🌳 Hide & Seek | Mossy Fuzzy (leaf camo) | Peekaleon (chameleon): treats count 3 more found |
| 🥊 Pet Rumble | Blaze Dragonet (flame stripes) | Pebblet (golem): +10 coins and a cookie every battle |
| 🌾 Wild Friends | Aurora Boo (northern lights), wild-only | Lumoth (moth), wild-only: the heart zone is 30% wider |

- Perks never change how a leaderboard game plays or what it scores: they only boost coins and items (never XP or Stardust, which feed the all-time boards), and never toward the exclusive cosmetics. Pinchy and Lumoth change play, but only in Claw Crane and Wild Friends, which have no leaderboard.
- One roll per finished game (not Wild Friends): 1.5%, or 5% for a great result (Great roll, Snackword in ≤3, Fetch in ≤5, any claw prize, Nap ≤1.2 s off, 300+ bubbles, 22+ treats, beating all 3 rivals). The find is picked from that game's two finds you don't currently own, so once you own both the game stops dropping them.
- Finds join your stable straight away with a random name. They show a 🌟 Rare tag in the Stable, their variant name everywhere (care screen, Hall of Fame), and they keep their look when retired.
- **Rare pet extras:** on the care screen a rare pet has its own floaty idle, a twirl every few seconds and a trail of its game's sparkle (🍀 🔤 🦴 🧸 ⭐ 🫧 🍃 🔥 ✨). At work it earns 25% more Stardust, and on trips it brings back 30% more Stardust, 2 extra treats themed to its game and double the Explorer hat odds. The extra Stardust is tracked in `S.dustRare` and left out of the Stardust leaderboard, so it only helps you.
- Rare and wild pets sell for 10 coins plus 1 per 10 XP, so they can't be farmed for coins.

## Pets
- Start by choosing a free Blobby, Kitty or Puppy. Each pet grows Baby → Kid (120 XP) → Teen (350) → Adult (800).
- **Pet store** (Shop → Pet store): Bunny 120, Froggy 120, Kitty 150, Puppy 150, Cub 180, Fuzzy 200, Peepers 220, Boo 260, Dragonet 400, Idol 500. Each species has a perk, e.g. Boo never poops, Dragonet earns 50% more XP, Puppy gets double fun from pats. Nine more species can't be bought: see Rare finds.
- **Stable**: all your pets. One is active; the rest rest in the stable and their needs don't drop. Sell any non-active pet for half its price plus 1 coin per 10 XP.
- Species art lives in `src/species.js`; all species share one frame so every hat and accessory fits.
- **Personality**: every pet rolls 2 traits (Foodie, Playful, Sleepyhead, Tidy, Cuddly, Show-off), each a small boost, plus a hidden favorite food (counts double) and a disliked toy (half the fun). You find them by trying things; the 💗 About button on the care screen shows what you know.
- **Bond hearts** (0–5 per pet): from pats and care (up to 20 a day), granted wishes, favorite food and trick lessons. Perks: chattier at 1, +5% Stardust at work at 2, reveals the favorite food at 3, +10% Stardust at 4, +1 Legacy star on retirement at 5.
- **Daily wish**: the pet that's out asks for one thing a day (a kind of food or toy, a bath, 10 pats, a nap, a hat, a trick lesson or a specific daily game). Granting it pays 10 coins (+5 per day in a row, up to 30), 15 XP and 5 bond.
- **Tricks** (🎓 on the care screen): Sit, High five, Spin, Roll over, Dance, Play dead, learned in order. A lesson is a short tap-along rhythm (watch once, then tap the beats); it uses the cheapest food you have as a treat and 6 Energy, 3 per pet per day. 3 good lessons master a trick (+20 coins, +40 XP); known tricks can be shown off and the pet performs them on its own.
- Four needs (0–100) that drop in real time, even with the app closed (capped at 72 h): Food −5/h, Fun −4/h, Energy −3/h awake (+20/h asleep), Clean −1.5/h plus −4/h per uncleaned poop. It poops about every 4 h; tap a poop to clean it.
- Care: Feed (food items), Play (toys, cost energy), Wash (soap, bubble bath), Sleep/Wake, and tap the pet for a pat.
- Shop: buy supplies, colors, hats, accessories and rooms with coins. Exclusives can only be won.

## Jobs and Stardust (idle layer)
- In **Stable → Jobs**, put pets to work. Each species has its own job (Puppy: mail carrier, Dragonet: treasure keeper…) and earns **Stardust ✨** while you're away, up to 8 h between collections.
- Rate per hour = stage (Baby 1, Kid 2, Teen 3, Adult 5) × job bonus × Cozy beds × where the pet is (active pet: ×0.5–1.5 by mood; stable: ×0.8) × today's game boost (+25% per daily game finished).
- Collecting has a 1-in-15 **Golden shift** (×3) and a chance per hour worked to find a job-themed item.
- **Stable → Workshop**: spend Stardust on Cozy beds, Bigger stable (work slots, start at 2), Overtime (longer shifts), Lucky finds, Pantry (needs drop slower), Lucky charm (+10% game coins per level), plus Stardust-only cosmetics.
- Stardust never converts to coins, so the coin economy stays as it was.

## More idle systems
- **Trips** (Stable → Trips): send resting pets to the Park (4h), Seaside (8h), Misty peaks (12h) or the Moon (24h, Adults only) for Stardust, items, XP and a rare Explorer hat. 2 trips at once.
- **Adult levels**: XP past Adult keeps leveling (every 400 XP), +10% job earnings per level.
- **Retirement + Legacy stars**: retire an Adult into the Hall of Fame for ⭐ stars (+5% Stardust each, forever).
- **Room decor** (Workshop): up to 6 Stardust furnishings shown in the room, each with a small boost.
- **Goals** (Stable → Goals): 20 milestones (Zookeeper counts only the pet store species; Lucky find = your first rare or wild pet) paying Stardust, exclusive cosmetics or permanent perks.

## Accounts and leaderboards
- **🏆 Ranks** tab: sign up with a player name, email and password; progress syncs to every device you sign in on (each save carries a revision number and the database refuses older ones, so a forgotten tab or old device can never overwrite newer play; a device that falls behind loads the newer save when you come back to it. The first sign-in on a device with its own progress asks which to keep, and an empty save never replaces real progress).
- **Today** boards for Odds On, Snackword, Fetch, Nap Timer, Bubble Count, Hide & Seek and Pet Rumble (Claw Crane and Wild Friends are left out: Claw machines differ per player, and Wild Friends has no score). **All-time** boards: streak, Stardust earned, Legacy stars, badges, games played.
- Backend: a free Supabase project. `supabase/setup.sql` creates the tables and rules (saves private, scores insert-only and range-checked, only today's/yesterday's games). The project URL and publishable key live in `src/cloud.js`; they're public by design.
- Supabase Auth → Confirm email is off (the free plan sends very few emails), so there's no password-reset email: reset a player's password from the Supabase dashboard (Authentication → Users) if needed.
- Saves keep only the last 60 days of game results (`trimHistory()` in `src/core.js`); older days are folded into running totals in `S.hist`, so streaks, games played and Odds On stats are unchanged and saves stay small.
- Without a connection the game works exactly as before, on the device's own save.

## Files
- `index.html` – the finished, self-contained app. Open it in a browser.
- `src/template.html` – page shell and all styles.
- `src/core.js` – helpers, saved state, item and cosmetic catalogs, rewards, sound, confetti.
- `src/pet.js` – pet drawing (SVG), needs simulation, care screen, hatching.
- `src/species.js` – pet species (art, perks, prices) plus hat and accessory art.
- `src/shop.js` – shop: supplies, style, pet store.
- `src/work.js` – jobs, Stardust, Workshop upgrades.
- `src/idle.js` – trips, retirement, decor, goals, adult levels.
- `src/bond.js` – personality traits and favorites, bond hearts, daily wish, tricks lessons.
- `src/stable.js` – stable: pets, jobs, trips, Workshop and goals tabs.
- `src/games/*.js` – one file per daily game. Each calls `GAMES.push({id,name,icon,blurb,reward,status,mount})`.
- `src/main.js` – navigation between Pet, Games and Shop.
- `src/badges.js` – Odds On badges: id, name, description, test function.
- `scripts/stats.js` – counts each badge's odds over all 1,000,000 numbers. The build fails if any number would earn no badge, if a badge can never be earned, or if two badges share an id.
- `scripts/build.js` – joins everything into `index.html`.

Odds On has 113 badges and every number earns at least one. Coins depend on where a roll ranks among all possible rolls (its percentile), not on raw points, so adding badges never inflates the economy.

## Commands
- `npm run build` – recompute badge odds (~5 s) and rebuild `index.html`.
- `npm start` – serve locally at http://localhost:5173.

To update the live site, rebuild, commit and push to `main`; GitHub Pages republishes `index.html` within a minute or two.

## Adding a game
Create `src/games/<name>.js` that pushes an entry onto `GAMES`, add it to `ORDER` in `scripts/build.js`, and rebuild. In `mount(el)`, render into `el`, store the day's state in `gs('<id>').days[dkey()]`, then on finish call `grant(reward)`, `gameFinished()` and show `rewardCard(reward)`. Return a cleanup function if you add global listeners.

## Notes
- Progress is saved in localStorage (key `petdle.v1`). Old Odds On progress (`oddson.v1`) is imported on first load.
- Days roll over at local midnight.
