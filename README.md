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

Every game also gives 10+ coins and XP. Finishing all games in a day pays a 25-coin bonus.

## Pets
- Start by choosing a free Blobby, Kitty or Puppy. Each pet grows Baby → Kid (120 XP) → Teen (350) → Adult (800).
- **Pet store** (Shop → Pet store): Bunny 120, Froggy 120, Kitty 150, Puppy 150, Cub 180, Fuzzy 200, Peepers 220, Boo 260, Dragonet 400, Idol 500. Each species has a perk, e.g. Boo never poops, Dragonet earns 50% more XP, Puppy gets double fun from pats.
- **Stable**: all your pets. One is active; the rest rest in the stable and their needs don't drop. Sell any non-active pet for half its price plus 1 coin per 10 XP.
- Species art lives in `src/species.js`; all species share one frame so every hat and accessory fits.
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
- **Goals** (Stable → Goals): 16 milestones paying Stardust, exclusive cosmetics or permanent perks.

## Accounts and leaderboards
- **🏆 Ranks** tab: sign up with a player name, email and password; progress syncs to every device you sign in on (newest save wins; the first sign-in on a device with its own progress asks which to keep, and an empty save never replaces real progress).
- **Today** boards for Odds On, Snackword, Fetch, Nap Timer, Bubble Count, Hide & Seek and Pet Rumble (Claw Crane is left out: every player's machine is different). **All-time** boards: streak, Stardust earned, Legacy stars, badges, games played.
- Backend: a free Supabase project. `supabase/setup.sql` creates the tables and rules (saves private, scores insert-only and range-checked, only today's/yesterday's games). The project URL and publishable key live in `src/cloud.js`; they're public by design.
- Supabase Auth → Confirm email is off (the free plan sends very few emails), so there's no password-reset email: reset a player's password from the Supabase dashboard (Authentication → Users) if needed.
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
