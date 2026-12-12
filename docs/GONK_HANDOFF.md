# GONK handoff for the next chat

*Verified December 12, 2026*

## Paste this into the new chat

> Continue my GONK project from the attached handoff or `docs/GONK_HANDOFF.md` in `blakewmumford-svg/DirtbikeGame`. My main robot’s saved training and yard position matter. Start from the latest `main` and build on the existing project. The live browser simulator is `gonk/simulator/index.html`. My original V14 is `gonk/index.html`. If I’m referring to a separate Roblox Studio simulator, use the place or project I provide and keep the browser build available. Verify the change before publishing it to the existing GitHub Pages link.

## Where to start

| Item | Location |
|---|---|
| Live GONK Motion Lab | [Open the browser simulator](https://blakewmumford-svg.github.io/DirtbikeGame/gonk/simulator/) |
| Original GONK V14 | [Open V14](https://blakewmumford-svg.github.io/DirtbikeGame/gonk/v14/) |
| Repository | [DirtbikeGame on GitHub](https://github.com/blakewmumford-svg/DirtbikeGame), branch `main` |
| Simulator source | `gonk/simulator/index.html` |
| Shared training and yard position | `gonk/simulator/training.json` |
| GitHub Pages workflow | `.github/workflows/pages.yml` |
| Headless trainer and save watcher | `scripts/train-gonk.mjs` and `scripts/watch-gonk-publish.mjs` |

The owner mentioned looking at a “new Roblox simulator” while preparing to switch chats. The repository and workspace checked for this handoff contain the browser simulator. No separate Roblox Studio place or Luau source was located. If the next request refers to Roblox, confirm which project the owner is looking at and get its place link, export, or source before choosing what to edit.

Keep the unrelated dirtbike game separate. Follow the repo’s `AGENTS.md` and read `SESSION_HANDOFF.md`. The original V14 launcher and versioned page come from `gonk/index.html`.

## What the owner wants

The goal is a GONK companion that can eventually move around the house, follow a guide or person, listen and answer, react through animated eyes, and make recognizable GONK sounds. A phone or tablet mounted horizontally would act as the face, microphone, and speaker. The simulator is mainly for watching GONK practice autonomously under harder conditions. The owner uses a Chromebook and an Android tablet and prefers simple controls and a stable link.

The owner wants the main GONK’s learned progress to survive new chats, reloads, and edits. The comparison robot should start with the original controller settings, learn independently, and be removable without touching the main robot. The owner expects simulator changes saved to GitHub to publish automatically.

## What works in the browser build

- **Workshop and woodland.** The course extends about 59 simulated meters, with gravel, slopes, boulders, two creek crossings, ramps, staggered left and right wheel bumps, a low gate, and a parked bus. GONK starts in solo practice or resumes a saved outing. **Release guide rover** sends the four-wheel guide out from its bay.
- **Balance and obstacles.** Each leg adjusts its hip and knee to its wheel’s height so the body stays level side to side. Forward lean can briefly accelerate the wheels to catch balance. GONK uses simulated gyro and camera depth readings. He can collide and fall. Falling against a crate or bus stops the body at contact. Assisted recovery checks front and rear clearance and can move him to a nearby clear spot. **Rock Crawl**, **Show hitboxes**, and **Try Blocked Recovery** let the owner see those behaviors.
- **Grapple drill.** The front-mounted hook has swept collision checks. GONK raises or lowers the body to align it with the practice socket. A shot can latch, hit the rim, or miss.
- **Questions and sound.** **Ask GONK** opens typed input. **Talk** captures one spoken question using the browser’s speech recognition when available. An automatic question appears every two minutes of unpaused viewing. GONK answers using V14’s built-in rules while continuing the activity. The simulator can answer supported arithmetic, date/time, and preset questions. General lookups are unavailable in the simulator adapter. **Enable sound** plays the embedded V14 recording and adds wheels, servos, gravel, impacts, grapple sounds, and a guide chirp.
- **Viewing and comparison.** The large yard view scrolls on mobile. **Full screen** fills the display, and **Show stats** opens the readouts. **Add beginner**, **Watch beginner**, and **Remove beginner** affect the second robot. The beginner trains during the viewing session.
- **Keep Tablet On.** The button remembers the owner’s On or Off choice across reloads. Other controls leave that choice alone. The footer reports the actual browser wake lock and the simulator retries when it is released. Browser and device power settings still apply.

## Training, saves, and publishing

GONK learns by evaluating variations of a controller against repeatable simulated trials and keeping candidates that score better. The score includes following or solo travel, balance, obstacles, grapple work, questions, and progress into the woodland. Local training runs off the animation thread when browser workers are available.

The GitHub workflow is configured for two training batches per hour, at minute 17 and minute 47. Each run evaluates up to 60 candidates, writes a shared checkpoint and simulated yard position, then publishes the page and checkpoint together. GitHub can delay scheduled jobs. The verified deployment runs trained successfully on GitHub. Check Actions for actual scheduled runs before claiming a particular overnight run happened.

On open, the simulator can use a newer valid GitHub position or resume its device save. Browser storage keys worth preserving are `gonk.crawler.training.1`, `gonk.roaming.mission.1`, and `gonk.tablet-on.preference.1`. The GitHub checkpoint is shared simulation progress. The simulator sends no voice audio or transcripts to GitHub. Browser speech recognition may use the browser vendor’s service.

GitHub Pages publishes changes committed to `main` through the existing workflow. For browser edits, use [GitHub’s simulator editor](https://github.com/blakewmumford-svg/DirtbikeGame/edit/main/gonk/simulator/index.html) and choose **Commit changes**. For local save-to-publish, an authenticated checkout at current `origin/main` can run `node scripts/watch-gonk-publish.mjs`. It watches only the simulator HTML, pushes after saves settle, and can fast-forward training-only commits. Check whether it is running before editing. Coordinate with it if you are committing manually. A watcher in a previous cloud session may have stopped.

One workspace used `/workspace/work/DirtbikeGame-publish` for publication. A separate checkout named `DirtbikeGame` held an older unpublished experiment. Start from GitHub’s current `main` in a new chat. Scratch builders and older HTML downloads are historical aids. The checked-in simulator HTML is the source to edit.

## Engineering and verification checklist

1. Check `git status`, fetch `origin/main`, and inspect the latest commits. A newer commit may contain only an automated training checkpoint. Carry learned weights and candidate counts forward when the course changes, then measure those settings on the new course.
2. Keep the trainer in sync with the simulator. The HTML embeds Three.js, the V14 audio, the animation, and the browser worker source. Changes to shared physics may also need changes inside `trainer-source`. `scripts/train-gonk.mjs` initializes the same collision world without WebGL from the main script before `let demo=setup(`; test this after changes that move the startup boundary, alter geometry, or change physics.
3. For a short trainer smoke test, run `node scripts/train-gonk.mjs 4` in a disposable checkout. It **writes** `training.json`. Keep the production checkpoint unless you are deliberately updating it through the normal training workflow.
4. Smoke-test in Chromium on a narrow viewport and full screen. Verify the page scrolls, the automatic question timer and manual input coexist, and **Keep Tablet On** retains its choice when other buttons are pressed. Verify guide release, crawl, blocked recovery, and adding/removing the beginner without changing the main controller or mission. Repeat relevant physics or persistence tests for the feature being changed.
5. After a requested publish, check the correct Actions run succeeded, fetch the live HTML, and fetch the adjacent `training.json`. Compare the live HTML with the intended revision and confirm the checkpoint still contains a valid mission. Use a fresh tab or a cache-busting query if testing an older loaded build.

### Last verified checkpoint

- Simulator feature commit `e7005ff5281a269402aa9950da7cdb1b3b85f432` and hosted training checkpoint commit `a9d48cd9ad44ce5254644ccafce26258d7ce8237`.
- [Successful Pages run](https://github.com/blakewmumford-svg/DirtbikeGame/actions/runs/49013406186). The live simulator HTML matched the checked-in file. The original V14 page still matched its GitHub blob `6e00bb03b8fb8c64b6f3c82f2739f44ceb95880a`.
- The live woodland checkpoint had **240 candidates tested**, score **40.45**, and saved position **x −12.14, z 39.79** on December 12 at 19:01 UTC. This is a snapshot. Later runs can change it.
- Browser tests covered the wake setting across controls and reloads, simulated lock release and reacquisition, fullscreen and fallback, automatic and manual questions together, mocked speech and mic denial, falls against solid objects, and independent beginner training/removal. Actual tablet microphone, long-duration wake behavior, and physical hardware are still unverified.

## Physical GONK notes

The owner said they already have a phone, a Ryobi battery, and ESP32 boards. The battery model, motor and servo models, chassis weight, and final dimensions are unconfirmed. The working simulator design uses two powered wheels and four leg servos, modeled as one hip and knee per side. The physical idea includes an IMU, a dock that supports the body before the balance motors shut off, and listening for the owner while docked.

The simulator’s controller runs against simulated sensors and contact. Real balance, autonomous docking, charging, and wake-by-name still need hardware validation. For the charging design, keep the Ryobi pack on a compatible charging system and the phone on a regulated charging path. A phone Qi pad alone is insufficient to charge the Ryobi pack. Follow the owner’s next priority. For a hardware milestone, first confirm the battery model, wheel motors, gearing, and weight before translating simulator settings to the physical robot.
