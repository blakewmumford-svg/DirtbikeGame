# Current handoff — read before editing

Snapshot: November 14, 2026, America/Vancouver. Imported from the long projectless Codex chat. The owner has now created a GitHub repository and a Codex project. This package was transferred directly into `blakewmumford-svg/DirtbikeGame` for the repository import. Work from this checkout; no ZIP extraction is needed.

## Current source

`dirtbike_wheelie_landing_fixed.html` is the only current game source in the repository root. Import SHA-256: `50c1fdaf31fc972b74cccea399d645411e0edb66acc1dfd35203de1bc6bbe041` (2,701,988 bytes). Future valid edits will change this hash.

Read `docs/CHAT_HISTORY_HANDOFF.md` for the full feature/history/asset/save details. Its `/workspace/output` and `/workspace/work` references describe the previous chat, not this new repository. Use repository-relative paths here. Old helper generators were deliberately excluded: some would overwrite later work.

## Latest features

- Three.js dirtbike stunt game with menus, ten colors, three island themes, ramps, tuning/presets, ragdoll/deformation, debug tools, controller support, and moon-fall scene.
- Wheelie mode turns off at airborne touchdown or front-wheel return. Holding throttle does not automatically restart it.
- Uploaded crash voices only. Generated Oof/Ouch/Ow/etc clips were removed. Full Mickey recording is about 8.97 seconds; original Tyler clip remains seven seconds. Bubbles match clips, follow the rider, and cannot be interrupted by regular chatter.
- Procedural engine/gear/rev/impact sounds and original 172 BPM DnB music. Lighter menu loop changes to full riding loop. Separate Bike, Voices, and Music sliders save their settings. Global mute/pause/background behavior exists.
- Latest addition: rear-tire dust and dirt, visual only, pooled 40 sprites +18 chips. Grounded moving rear-tire contact emits; stationary/airborne/rear-off states do not. Menus/reset/space fall clear it. Three targeted browser checks passed; physical-device appearance/performance still needs the owner to try it.

## Main unresolved issue: multiplayer

Trystero is selected by default. Supabase remains available. The owner requested retrying Trystero before pursuing Supabase. Their actual log:

```
14:18:07 | Starting Trystero | hosting · 448
14:18:07 | Loading Trystero
14:18:08 | Relay status | test.mosquitto.org/mqtt:closed, broker.emqx.io/mqtt:closed, broker.hivemq.com/mqtt:closed
14:18:38 | No relay reachable | Try another network and copy connection details
```

Trystero 0.22.0/mqtt loads successfully. Relays are Mosquitto 8081, EMQX 8084, HiveMQ 8884, over WSS. No TURN service was configured. Real Chromebook/tablet joining is unconfirmed. Network type and results of a suggested hotspot comparison have not been supplied.

The previous test browser had public-relay TLS trust failures. With a real local MQTT broker, signaling offers/answers were exchanged but the environment produced no ICE candidates; an independent WebRTC probe also produced none. Simulated Trystero callbacks passed room/roster/map/pose/leave checks. Do not call that real cross-device success. The pinned MQTT `getRelaySockets()` may retain initial WebSocket references, potentially making retry reporting stale; investigate that as well as network reachability.

Supabase has no real project setup/credentials from the owner. Prior Phoenix-server tests were simulated. Do not treat the optional Supabase mode as a configured service.

## Import and next steps

1. Verify this root game matches the import hash, then read the docs.
2. Run `npm ci`, `npm run check`, and `npm test`; install Chromium if required.
3. Keep the current gameplay intact. Ask the owner what to work on next. For multiplayer, collect actual browser/relay errors and perform a real two-device test instead of blindly changing providers.
4. Commit the imported project and future handoff updates to the intended repository/branch. The previous chat connected to this repository to perform the import.

The complete playable audio/music is embedded in HTML. `npm run extract:audio` recovers working WAV/MP3 assets. Untrimmed source videos, launcher HTML, local tuning saves, accounts/credentials, and the old chat's full conversation do not automatically transfer.

## Port-package verification

The portable package was installed with `npm ci` and passed `npm run check` plus all six bundled browser suites (24 checks) in the original environment after replacing absolute paths with repository-relative paths. Embedded-audio extraction was also checked. This does not resolve the public-relay/physical-device multiplayer failure. Results of running the portable suites can be regenerated under `reports/` in the new project.

## Repository continuation

Repository: https://github.com/blakewmumford-svg/DirtbikeGame
Branch for the initial import: main. The repository was empty before transfer; existing work was not overwritten. Start new Codex chats from this repository and read this file plus AGENTS.md. The root HTML matched the verified port package at import; the rear-tire spray adjustment below changes that hash. Optional untrimmed recording videos were not added; playback audio and music are embedded. No deployment or repository visibility change was performed.

## Rear-tire spray visibility — November 14, 2026

Current source remains `dirtbike_wheelie_landing_fixed.html`. Increased the existing rear-tire dust slightly: larger, more visible puffs, modestly higher emission, and a little extra upward dust/dirt spray under throttle. Retains the 40-sprite/18-chip pool, terrain colors, contact gating, and cleanup. No physics or audio changes.

Validation: `npm run check` and all six `npm test` browser suites passed, including dust emission/excluded states/cleanup and bounded particle count. Physical Chromebook/tablet appearance and performance still need the owner's check. Real cross-device multiplayer remains unresolved. Next: try the updated HTML while accelerating on the ground and judge the spray amount.

## Debug dust-size control — November 14, 2026

Added **Rear-tire dust size** at the top of the Debug tab (G → Debug). Range 1×–12×; default/minimum 1× preserves the current spray. Higher values enlarge dust sprites and increase their upward launch speed for huge rising clouds. Dirt chips stay small; particle pools and physics remain unchanged. Uses the existing tuning schema, auto-save, presets, import/export and launcher profile bridge; old profiles default to 1×.

Validation: `npm run check`, all six browser suites, and a focused dust rerun passed. The new browser check verifies bounds, 12× cloud sizing, increased height, reload persistence and the unchanged 58-particle pool. Existing contact exclusions and cleanup still pass. Next: owner checks visual preference on the Chromebook/tablet; real cross-device multiplayer remains unresolved. Source remains `dirtbike_wheelie_landing_fixed.html`.

## Bike visual realism, throttle animation, rainbow paint — November 14, 2026

Current source remains `dirtbike_wheelie_landing_fixed.html`. Added 96 square rubber tread knobs per wheel (one instanced draw per tire), open spoked rims, hubs, brake discs/calipers, engine fins/covers/bolts, chain, foot pegs, suspension trim, tapered tank/shrouds and slimmer motocross fenders/number plate. Handlebars now include crossbar, grips, levers and cables. The original deformation/detachment references remain supported. These are procedural visual details within the existing stylized game; handling/collision dimensions are unchanged.

Mounted rider now has articulated arms and gloves. W/Up/controller throttle smoothly twists the right grip and wrist and dips the elbow; release returns to rest. Animation does not change engine/physics values. Added Rainbow as paint index 10, preserving existing color indexes and save key. It cycles about once every four seconds on painted parts in menus and riding; solid colors stay fixed. Rainbow selection uses existing menu save and room identity paths. Cloned remote paint uses explicit part tags so animated hues do not break later paint changes.

Validation: `npm run check` and all seven browser suites passed. Re-ran the visual suite after final bodywork changes; all four checks passed, including a running render loop with real W key press/release, tire tread, rainbow cycle, reload persistence and switching back to solid paint. Browser screenshot inspected under `reports/bike-realism.png`. Physical Chromebook/tablet appearance and performance still need the owner's check; multiplayer remains unverified across real devices. Next: try the updated HTML, choose Rainbow in bike colors, and use C for closer camera views of the throttle hand.

## Fixed first-person camera — November 14, 2026

First-person view now uses an exact bike-frame mount (local 0, 2.5, -0.30), forward of the helmet, aimed slightly down toward the front bike. Removed first-person position interpolation so acceleration, turns and switching views cannot make the camera trail backward into the rider. Camera orientation follows frame pitch/lean; external views, menus and the moon cutscene restore world-up. Other camera modes retain their existing follow smoothing.

Validation: syntax/audio check and the focused browser visual suite passed. A new camera check verifies identical local mount position after abrupt translation, yaw, pitch and lean, and world-up restoration on switching out. Inspected `reports/first-person.png`: unobstructed scene with front fender at the bottom, no helmet. Full regression result is recorded below after completion. Source remains `dirtbike_wheelie_landing_fixed.html`; real device performance and live multiplayer remain unverified.

Full first-person regression run: all seven `npm test` suites passed after the camera change. Next: owner tries C → first-person in the updated HTML.

## Stable hosting preparation — November 14, 2026

User requested a bookmarkable hosted address. Added `.github/workflows/pages.yml` using the official GitHub Pages actions. On main game changes or manual dispatch it stages only the current game HTML as `_site/index.html` and deploys that artifact, preserving the single HTML source of truth. README documents one-time Pages activation, expected address, per-device browser autosave, and a one-time JSON transfer from old downloads if needed.

Git read works through the existing platform proxy; `gh api repos/blakewmumford-svg/DirtbikeGame/pages` was denied. Runtime network policy excludes api.github.com, so CLI auth status cannot establish usable API credentials. No token was requested, copied or embedded, no network configuration was changed, and repository visibility was not changed. The owner must choose Settings → Pages → Source: GitHub Actions, then manually rerun the workflow if necessary. Hosting remains unverified until a successful deployment and an HTTP check of the public address. No automatic GitHub commit of browser tuning is implemented.

## Owner-default publishing and engine sound — November 14, 2026

Owner requested an in-game way to publish local tuning. Debug now has **Publish defaults (owner only)** → **Copy settings & open GitHub**. It snapshots tuning/debug choices, copies them (or exposes a selectable fallback), and opens the owner publishing workflow. User confirms in GitHub by pasting into **Settings copied from game** and running on main. This is an explicit two-site publishing flow, not silent slider auto-push. No credential is stored or requested by the HTML. The UI button is visible to everyone; the workflow only runs for `github.actor == github.repository_owner` on main.

Added `scripts/publish-defaults.mjs`: strictly validates the complete numeric schema and boolean debug views, then updates only built-in values and DEFAULT_DEBUG in the single game HTML. Added `.github/workflows/publish-defaults.yml`: validates/checks, commits, pushes, and deploys Pages in the same serialized run (GITHUB_TOKEN pushes do not trigger another workflow). Existing browser saves remain intact; the Defaults button now applies published debug-view defaults too. Actual GitHub dispatch with the owner's local settings has not been run; owner must confirm the first publish. README documents this flow and branch/Actions permission failure possibilities.

Owner also requested more realistic engine audio. Replaced the static harmonic exhaust tone with a generated, looping 16-cycle single-cylinder four-stroke combustion-pressure buffer, including small firing variations, exhaust resonance and high-frequency attack texture. Added DC filtering; reduced the pure crank tone and intake hiss; load-dependent exhaust filtering/level; slightly uneven idle; smoother RPM rise/fall; brief muted overrun burble on throttle release. Airborne free rev still follows throttle, sound-only shifts remain, and drivetrain/handling, uploaded-only voices, music and independent gains are unchanged. No external engine recordings were supplied or downloaded; this remains synthesized audio, tuned for a more natural exhaust character.

Validation in progress: syntax and publishing validation tests passed; focused engine browser checks passed for audible idle, bounded waveform, throttle response, airborne release despite high travel speed, gear selection, bike mute and pause. Full regression result follows after completion. Real device sound quality still needs the owner's audition. Source remains `dirtbike_wheelie_landing_fixed.html`.

Final validation: `npm run check`, publisher input/repeatability tests, both workflow YAML parses, and all nine bundled test suites passed, including browser settings-copy flow and existing audio/music/voice, wheelie, dust, camera, and simulated multiplayer regressions. Changes are being committed and pushed for the existing Pages deployment; live deployment cannot be verified here because the runtime network policy blocks the Pages/API destinations.

## Photo-reference bodywork and airborne tabletops — November 14, 2026

Owner supplied blue motocross/pit-bike references and a mountain-bike tabletop photo to clarify left/right arrow behavior. Updated the procedural bike to use thin shaped fender/tank/seat shells, angular radiator shrouds with white/cyan graphics, a tapered tail, aluminum twin-spar frame details, more upright forks, radiator slats, colored rim beads and 99 race plates. Existing paint choices (including Rainbow), knobby tread, sound, tuning and saves remain. This improves the stylized model silhouette; it is not a photorealistic scan or licensed brand replica.

Left/right keyboard arrows now control a sideways tabletop roll ONLY while airborne (roughly 80 degrees held). Bike and mounted rider lean as one frame; heading and horizontal travel remain unchanged. Release eases back upright. A/D and controller left stick retain ground steering/air yaw spins; up/down arrows still throttle/brake. Left/right arrows have no ground steering action. Help and jump-test instructions explain this split. A severe sideways landing uses the body-impact path rather than falsely counting as a clean tire landing. Reset/J repair restore roll; first-person and remote pose rendering use the same frame roll. Tire contact probes still approximate pitch-based two-wheel contact; this is not a full six-axis rigid-body solver.

Focused tabletop tests passed both directions, neutralization on release, unchanged yaw/travel, disabled ground arrows with working A steering, sideways landing/body collision, and repair/reset. Browser model screenshot inspected in reports/bike-realism.png. Current source remains dirtbike_wheelie_landing_fixed.html. Full regression outcome follows. Next: owner tries airborne arrows in the hosted game and judges resemblance and tabletop feel. Real multiplayer and physical device behavior remain unverified.

Final tabletop/model validation: `npm run check` and all ten browser/validation suites passed. Changes prepared for commit and push to main, which triggers the existing Pages workflow; live deployment status cannot be checked through this runtime's network policy.

## Solid ramps, modifier tricks and timed events — November 14, 2026

Owner reported see-through ramps. Root cause: the earlier shell winding correction had inadvertently also reversed the original ramp deck indices. Removed that reversal only inside addRamp; all seven decks now have upward normals and can be ray-hit from above. Added bases/end lips to close the existing side-skirt volumes. Verified a browser rendering in reports/solid-ramps.png. Bike shell winding is unchanged.

Added airborne rider tricks: Shift no-hander, Ctrl superman, Alt can-can, with articulated arms/legs and an upper-body rig. Ctrl/Alt support quick taps (1.2-second pose window) to avoid needing to hold a browser modifier with W; ordinary key combinations may remain browser-reserved. Landing/reset/menus/crashes return the pose to neutral. Shift still boosts on dirt. Airborne speed limits preserve boosted takeoff momentum when releasing Shift. Existing tabletop arrow and A/D controls remain.

Added non-destructive natural events: thunderstorm (rain/low thunder), dust storm (pooled drifting dust/mild haze), earthquake (low rumble/ground dust/gentle external-camera shake). First-person has no quake shake. Events do not remove objects or change drivetrain/terrain collision. First random event starts after 600 seconds of active riding, lasts 120 seconds, and next event starts 600 seconds after the prior start (480 seconds after its end). Menus, pause, hidden tabs and moon-fall suspend the timer/effects. Debug → Natural disasters provides a type selector, Start now, Stop event and locally saved Automatic events toggle. Stop reschedules the next automatic event in ten minutes. Weather is local per browser, not synchronized across multiplayer peers.

Focused tests passed upward/ray-visible decks on all seven ramps, distinct airborne poses and neutral landings, quick Ctrl/Alt taps, timing/cadence, manual start/stop, pause/menu freezing, and driving during every disaster. Full regression outcome follows. Physical-device appearance/performance and real multiplayer still need owner testing. Current source remains dirtbike_wheelie_landing_fixed.html.

Final validation: `npm run check`, `git diff --check`, and all eleven regression/validation suites passed. Ready for push to main and the existing Pages workflow. Hosted deployment cannot be independently checked from this runtime's blocked Pages/API network routes.

## Multi-touch controls, input parity, bottom-edge layout — November 14, 2026

Owner requested mobile, keyboard and controllers on mobile, then explicitly asked to move the utility buttons from the middle to the VERY bottom. Touch UI auto-detects coarse pointers/maxTouchPoints; per-device Info → Touch controls offers Automatic/Show/Hide. Multi-touch pointer capture uses an independent state/map, merged with keyboard and Gamepad values for throttle, braking, steering, tilt, boost, animation and audio. Gas/brake flip pitch in air. Tap Wheelie; Boost is ground boost/air no-hands. Tricks drawer offers all three stunt poses.

Camera/Pause/Repair sit flush against the bottom-left edge; Garage/Tricks against the bottom-right edge (safe-area inset honored). Primary riding pads sit just above them at the outer edges; no floating center toolbar remains. Tricks drawer is on the left edge. Mobile sound sliders moved into Info and the closed garage header is hidden, leaving the road view clear. Info is interactive and scrollable. Portrait/landscape screenshots inspected at reports/mobile-390.png and mobile-844.png. Touch holds clear on pointerup/cancel/lostcapture, menu, pause, reset, hidden tab, blur, pagehide, orientation change and hiding the controls. Keyboard and touch state are not conflated.

Standard controllers retain existing driving/menu navigation. RB/R1 adds air no-hander; LB/L1 adds air superman (still ground pause); B/Circle adds air can-can (still ground contacts); right-stick X adds air tabletop (ground camera orbit retained). L3 pauses anywhere. Hot-unplug clears controller values. No real hardware connection has been tested; simulated Gamepad API tests cover analog response, airborne trick/roll and disconnect.

Validation: syntax/audio check and all twelve suites passed before the final bottom-edge/Info CSS refinement. Focused mobile tests rerun on final layout, including exact bottom-edge button position, portrait/landscape bounds, two-finger throttle/steer with independent release/cancel, keyboard coexistence, menu/pause release, wheelie/tabletop/trick access, mobile gamepad input/disconnect and touch preference persistence. Final result follows. Source remains dirtbike_wheelie_landing_fixed.html. Next: owner refreshes the hosted game and tests actual devices. Live two-device multiplayer remains unverified.

Final validation: all twelve regression suites passed, then the final-layout mobile suite passed all six checks after the last CSS refinement. Exact utility-button bottom positions were asserted in portrait and landscape; Info preference hit-testing passed. Final syntax and diff-whitespace checks passed. Commit/push to main uses the existing automatic Pages deployment; no live deployment verification is available through this runtime's network policy.

## Player indicators, balance/walking poses, random mobile trick — November 14, 2026

Owner explicitly scoped this request to: color-coded arrows toward peers; forward/back rider lean for throttle/braking; feet down at stops and reverse walking while holding bars; one random mobile trick button. Implemented only these gameplay/UI changes plus their tests/docs.

Added paint-colored indicators with rider names/distances, screen-edge arrows for off-screen/behind peers and downward markers for visible peers. Uses existing remote pose registry; updates after camera placement, hides stale/non-riding/disconnected peers, removes DOM on leave, cycles rainbow color. No transport/protocol changes and no live cross-device connection claim.

Visual rider balance blends forward under throttle and back while braking forward motion. Feet lower to terrain at stops and in reverse; reverse steps alternate feet, hands remain attached to grips. Forward/airborne poses return to footpegs. No drivetrain, wheelie/steering, map, sound or disaster parameters changed. Upper body is hidden locally in first-person so the new leaning helmet cannot enter the fixed camera; cloned remote upper bodies remain visible.

Replaced the mobile Tricks drawer with a single Random trick button in the same bottom-right slot. Airborne taps uniformly select No-hander, Superman or Can-can; ground/paused/crashed use is disabled. Mobile Boost remains ground boost and no longer also selects a particular airborne trick. Keyboard/controller trick controls are unchanged. Bottom-edge layout is preserved.

Focused tests passed lean directions without simulation changes, terrain-level boots, alternating reverse steps with fixed hands, return to riding/air poses, all three random selections, indicator color/side/behind-camera behavior, stale hiding and leave cleanup. Reverse pose screenshot inspected at reports/reverse-walk.png. Existing throttle-arm check now compares elbow dip relative to the other arm because the requested new balance pose changes its neutral height. Full regression result follows. Source remains dirtbike_wheelie_landing_fixed.html; real devices and live multiplayer still need owner testing.

Final validation: `npm run check`, whitespace checks and all thirteen suites passed. The focused rider/indicator suite also passed after the final arrow-label spacing adjustment. Existing mobile test advances the visual frame before tapping the airborne-only random button; all three random outcomes are covered separately. Changes prepared for push to main and existing Pages automation; the hosted deployment cannot be independently verified through this runtime's network policy.

## Enter Debug, host room tuning, remove tabletop controls — November 14, 2026

Owner prioritized Enter opening debug, no mobile Debug affordance/shortcut popup, host-controlled shared room changes, and removal of sideways arrow tilt. Enter/Numpad Enter opens the Debug tab while riding and closes it on the next press (normal text fields/buttons retain Enter). Removed G shortcut; desktop header/help now say Enter. Removed mobile Garage button; collapsed tuner and shortcut hints stay hidden on touch. Random trick remains at the bottom-right.

Removed touch Tilt buttons and disabled arrow/controller tabletop roll. A/D/left-stick steering and air yaw spins remain; right stick again orbits the camera in air. Ground cornering lean is preserved.

Added shared tuning snapshots to existing host/welcome messages and a host tuning-update message. Guests accept tuning only through the already-selected-host message path, see disabled tuning/preset controls, and cannot change shared values via normal UI/applyValues. Host changes refresh all guests and periodic announcements catch late joiners. Local guest tuning is backed up and restored on leaving; room snapshots are not persisted over it. This is authority within the existing peer room, not authenticated backend/anti-cheat enforcement. Debug view toggles and local test actions are not a protocol for changing every peer's UI; room sharing covers tuning parameters. The separate GitHub-owner global-defaults workflow remains.

Validation: syntax and all thirteen suites passed. Extended simulated Trystero test checks real Enter key opening/closing, host-to-guest updates, guest read-only controls, ignored non-host updates, and local settings restored on leave. Updated mobile and arrow regression tests verify no Garage/Tilt buttons or sideways roll. Real-device/live cross-device network success remains unverified. Source remains dirtbike_wheelie_landing_fixed.html.

## Shared disasters, expanded course and reactive wildlife — November 14, 2026

Continuing all requests from the owner’s large world-expansion message: weather for everyone, new disasters/party, meteor showers, ten-minute cadence, random button above Brake, more jumps, animals, bear attacks, fleeing foxes, and wolf packs of 5–15 that attack only at close range.

Weather now uses immediate host `weather` messages plus current event snapshots on host announcements/welcome. Guests accept them only from the selected host through the existing validated-host path; cannot start/stop/override weather. Start/Stop and automatic checkbox updates broadcast. Late joins and periodic snapshots restore current effects and remaining time. Thunder has an immediate low rumble when started, respecting audio unlock/mute. Added shallow ride-through flood water, isolated animated wildfire patches/smoke, manual-only confetti party mode, and meteor showers with pooled glow/streaks. The automatic pool is storm/dust/quake/flood/fire/meteor; never party. Events last 120 seconds; automatic starts every 600 seconds. Solo counts active riding; room host uses a one-second elapsed-time clock that continues through menus/pause and catches up after background throttling. Host must keep the page open. Rendering interpolates between host ticks; local cutscene/hidden/pause visibility does not control the shared timer.

Random trick moved into the right riding pad in the same grid width/height directly above Brake. Bottom-left utility buttons remain at the bottom. Added eight ramps (15 total) and six jump-through rings; new approaches avoid scattered rocks/hills. Existing decks remain solid.

Added three bears, five foxes and two seeded wolf packs, each 5–15 wolves, with recognizable procedural meshes, roaming/gaits and instanced parts (40 draw batches rather than one draw per animal part). Bears chase within 65 meters and swipe within 2.3 meters, causing damage/ragdoll with a six-second cooldown. Foxes flee within 25 meters. Wolves warn within 25 meters, howl/growl by pack distance, and attack only within four meters; five-second pack cooldown prevents simultaneous repeated bites. Existing damage scaling and repair/reset remain. Wildlife calls use synthesized audio through effects gain, without changing uploaded human reactions. Wildlife AI/damage are local per browser; not authoritative shared server animals. Shared-event synchronization is separate.

Focused tests passed all new effects and cleanup, party exclusion/meteor inclusion, timing, driveability, 15 upward-facing ramps and clear new ramp centers, bear chase/damage/ragdoll/cooldown, fox fleeing, wolf warning versus close attack and pack cooldown, and 5–15 pack counts. Simulated multi-peer tests verify actual guest effect visibility for host events, guest start rejection, snapshot restoration, stop propagation, late-join meteor state and room clock progress while host is in a menu. Screenshots inspected for wildlife, meteor sky and mobile button layout. Full final regression result follows. Current source remains dirtbike_wheelie_landing_fixed.html. No production network/hardware multiplayer claim is made from simulated tests.

Final validation: `npm run check`, `git diff --check` and all fourteen test suites passed on the final implementation. This includes simulated guest effect visibility for storm/flood/fire/party/meteor, late joins, room clock progress in host menus, event timing/pool checks, animal behaviors/cooldowns, new ramp surfaces and the exact mobile Random-trick/Brake alignment. Physical-device performance and production relay/two-device connectivity still require owner verification. All clients need to reload the deployed version to understand the new shared-event messages.

## Pending wildlife/boost/disaster upgrades completed — November 15, 2026

Resumed after the old executor failed. Synced from main at 9a2be0c before edits. Owner repeated the pending requests and clarified party access follows people permitted to edit tuning, not a separate GitHub-identity login.

Keyboard boost is now Backspace; browser navigation is suppressed while riding (text editors keep normal deletion). Boost automatically provides full ground throttle for keyboard, touch and standard controllers. Shift remains the airborne no-hander and is no longer ground boost. Airborne boost does not implicitly pitch/backflip the bike; existing trick inputs remain.

Wildlife scales: bear 4.6 versus old 1.15 (four times the old dimensions), wolf 1.55 versus .85, fox .78 versus .60. Modest bounded population increase: four bears, seven foxes, two seeded packs of 8–15 wolves, still within the requested 5–15 range. Instanced batch count stays 40. Wolves howl/growl based on nearest pack-member distance; entering ten meters starts a short pursuit, while bite contact stays four meters with the existing pack cooldown.

Fast animal impacts at >=12.5 m/s (~45 km/h) use swept, size-aware checks, launch any species with ballistic gravity/bounce/tumble and independently flailing articulated limbs, eject the rider and heavily damage/bend the bike with detached fender/exhaust/handlebars. Animal ragdolls recover after twelve active seconds with a recovery cooldown; no unbounded spawning. Slow attacks cannot pre-empt fast vehicle impacts before the larger body is reached. Existing damage scaling, J repair and R reset are preserved. Animal AI/physics remain local per client, as previously documented.

Debug now shows nine visible event buttons at the top, replacing the dropdown/Start now flow: Thunderstorm, Dust storm, Earthquake, Flood, Wildfire, Party mode, Meteor shower, Volcano and Tornado. Volcano adds an erupting cone/crater and pooled lava projectiles/ash. Tornado has a visible funnel and radial/tangential/upward forces for nearby bikes and ejected riders; stopping it removes the force. Added both to the ten-minute automatic pool; events still last two minutes. Party remains manual and uses exactly canEditTuning permission (room host in multiplayer / local solo player). Guest event buttons are disabled and incoming updates still require selected-host authority. Shared state and late-join snapshots include new event types.

Party has a new original eight-second bright dance-pop instrumental, generated once in WebAudio, inspired by the requested K-pop-like energy without using commercial recordings. It replaces the riding music only during party mode, uses Music volume, ducks for uploaded reactions and follows pause/focus/mute. It has a separate pooled source; no reaction clips or existing DnB loops were replaced.

Focused checks passed Backspace+gas, controller/touch boost-alone behavior, exact bear scaling and moderate population, wolf howl/chase, ballistic crashes for all three species including rider ejection/bike debris, actual fast-approach collision priority, disaster button presence, tornado lift/swirl/stop, and party loop/mute/pause. Shared-event simulated tests now include volcano/tornado and party control permissions. Preview images inspected in reports/larger-wildlife.png and reports/disaster-buttons.png. Full final regression result follows. Backflip pivot/camera geometry was inspected in the preceding read-only question and has not been changed in this implementation.

Final validation: `npm run check`, `git diff --check` and all fifteen suites passed on the final code, including the added fast-approach priority regression. Tests use browser emulation and simulated room delivery; production two-device relay connectivity and physical-device performance remain unverified. Commit/push triggers the existing Pages workflow. Everyone must reload the deployed version to receive the new event modes and controls.


## Forward knees, toggle tricks, wheelie bank and larger touch Boost — November 15, 2026

Corrected the normal riding knee bend toward the front (-Z) and kept planted/walking knees ahead of both hip and foot, including reverse steps. Existing extended Superman targets remain. Keyboard Shift (no-hander), Ctrl (Superman) and Alt (can-can) now toggle on a fresh press and off on the next press of the same key, blending smoothly back to riding. Auto-repeat cannot toggle repeatedly; landing, reset, menus and crashes clear the latch. Controller and mobile timed/held trick behavior is retained.

Grounded wheelie steering now banks the complete bike/rider assembly into the turn, with a bounded target of about 24 degrees. Heading change builds from the bank using a speed-aware turn rate instead of direct steering yaw. This is controlled bank-based handling, not a new full rigid-body simulation. Normal ground steering, airborne controls, wheelie touchdown cancellation and deliberate re-arming remain.

Mobile Boost is now a highlighted full-width bottom row in the right riding pad, at least 62px high in portrait and 54px in landscape. Wheelie moved beside Random trick, which remains directly above Brake with matching dimensions. Bottom utility controls remain. Small landscape pads are bounded to avoid overlap. Fixed the renderer canvas CSS to the viewport so rotating from landscape to a small portrait screen cannot retain an oversized layout viewport and push controls off-screen. Backspace remains keyboard gas + boost.

Validation: `npm run check`, `git diff --check` and all sixteen regression suites passed after the final viewport fix. New riding-controls checks cover forward knees across riding/stopped/reverse gait samples, all three real keyboard trick toggles and repeat/landing cleanup, and left/right wheelie bank before heading change. Input tests cover 390x844, 844x390 and 320x480 with rotation, multi-touch, control bounds and larger Boost. Inspected forward-knee and mobile preview screenshots. Browser emulation and simulated room delivery do not establish physical-device feel or live two-device connectivity. Current source remains dirtbike_wheelie_landing_fixed.html. Existing GitHub Pages workflow deploys pushed changes; production deployment cannot be verified from this environment's network. Next useful step is owner playtesting wheelie lean and mobile button comfort after reload.


## Responsive wheelies and damaging world events — November 15, 2026

Owner found pure bank-based wheelie yaw too weak. Wheelie turning now combines 78% of the original speed-scaled steering rate with 35% of the bank-derived rate. Whole bike/rider still leans toward the turn with the existing ~24-degree bound. A/D respond immediately; left/right focused checks now require meaningful heading change rather than zero first-frame yaw. Knees, toggle tricks, Backspace gas+boost and larger mobile Boost remain.

Floods emit pooled tire spray and expanding ripple marks while moving through shallow water; airborne/dry terrain does not emit. Dry dust is suppressed beneath floodwater. Pools are bounded (64 drops, 12 ripples), hidden in menus and cleared when events stop.

Tornadoes follow a deterministic roaming path across the map. Inside the capture zone, the bike or ejected rider follows a rising orbit for roughly two circuits before a strong outward/upward throw. A ten-second recapture cooldown prevents immediate trapping. Center, visual funnel and forces use the same shared event clock; ordinary surrounding suction remains.

Meteors and volcano projectiles now share a bounded 18-rock world-space pool. Event id/time determine target locations, sizes and ballistic paths, independent of local rider position. Meteors descend onto terrain and volcanoes throw large glowing rocks from the crater. Landed rocks remain solid for their slot lifetime (up to about 13 seconds for meteors, seven for volcano rocks), then recycle; all clear with the event. Impacts produce an expanding dust ring, deep rumble and brief camera shake everywhere on the map, including first person. Falling hits and nearby landing blasts cause damage/ejection; riding into landed rocks causes damage/ragdoll. Relative swept-volume tests cover fast approaches. Ejected body joints also collide with rocks. Volcanoes emit pooled rising smoke and crater heat causes damage. Wildfire patches sit on terrain and inflict periodic contact damage with a cooldown; all routes between hazards remain usable. Event effects and local collision consequences stop with the event. The shared host/guest authority, automatic ten-minute cadence/two-minute duration, late-join snapshots and manual-only party permission remain. Damage and ragdoll are locally simulated, consistent with the existing game; no authoritative physics server was added.

Party music is replaced with an original stereo eight-bar loop at 132 BPM (~14.55s), using minor-key electro-pop harmonies, punchy kick/claps, syncopated bass, fills and a layered hook. It uses no sampled commercial track or generated human voice; all seven owner-recorded reactions and independent music gain/duck/pause behavior remain. This replaces the earlier eight-second party loop only.

Added hazards suite covering shallow-water spray/ripples, roaming two-orbit tornado release, terrain impacts/shake, direct falling hits, landed-rock crashes, shared snapshot reconstruction, fire damage/cooldowns/stop, and volcano smoke/rocks. Extended simulated room test to compare host/guest hazard trajectories at identical event times. Mobile test now waits one animation frame after CDP touch delivery, addressing an asynchronous cancellation assertion caught during the initial regression run. Updated party duration and responsive wheelie assertions. Final validation result follows. Current source remains dirtbike_wheelie_landing_fixed.html. Browser emulation and simulated multiplayer do not verify physical-device feel or production two-device relay connectivity; the useful next step is owner playtesting these hazards after Pages deployment.


Final validation: `npm run check`, `git diff --check` and all seventeen suites passed on the completed game implementation, including the simulated host/guest trajectory comparison. The final hazards suite also passed an added fast swept approach that crosses a rock between samples and correctly ejects the rider. Flood-spray preview was visually inspected. Changes are ready for the existing Pages deployment workflow; production deployment is not verifiable through this environment's network. Everyone should reload after deployment so all clients use the new shared hazard geometry and paths.


## Warned lightning and tighter slow wheelies — November 15, 2026

Thunderstorms now have actual jagged sky-to-ground lightning, a brief local point-light glow, thunder/crack rumble and impact shake. The host (solo player locally) selects one strike every five event seconds. A ground ring and nearby MOVE warning precede it by 1.25 seconds. Tracking uses a 2.5m horizontal area: moving to a new area resets the idle timer. Chosen-rider targeting chance rises from 18% to 92% between four and fourteen seconds stationary, and idle riders also receive greater selection weight among room candidates. Marked targets do not follow the rider, so moving outside the 4.5m hit radius dodges the strike. Hits cause 50 base damage and ragdoll once per strike. Excluded targets: menus/space/ejected riders, stale remote poses and off-island positions. Host menus still allow strikes against active remote riders through the existing shared event clock.

The host broadcasts each planned strike through the existing weather snapshot. Optional validated lightning fields carry event id, sequence, target coordinates and strike time; periodic announcements and welcome snapshots retain it. Guests never select strikes, and the selected-host message path rejects unauthorized weather updates. Invalid coordinates/times/ids are rejected. Lightning meshes/target history clear with events; previous hazards, cadence and party permissions remain.

Wheelie direct steering now decreases smoothly with forward speed: control multiplier is 1.45 near walking speed, falling to .65 at 18m/s; the prior bank contribution remains. Thus slow wheelies turn more sharply, with immediate input response, while the complete bike and rider still lean into the turn. No pitch balance, airborne controls or touchdown behavior changed.

Focused checks passed both steering directions at 2/8/18m/s, stationary-vs-moving targeting across 680 strike opportunities each (~92% vs ~18%), warning before damage, successful dodging, single-hit ejection, stop cleanup, snapshot restoration and malformed-target rejection. Simulated two-browser room checks passed host warning delivery, non-host override rejection and guest visible strike with damage/ragdoll. Lightning preview screenshots generated for visual inspection. Final full regression result follows. Current source is dirtbike_wheelie_landing_fixed.html; physical-device feel and production two-device connectivity remain unverified.

Party music request is pending the owner's audio/video attachment. Owner identified the actual “It's Raining Tacos” song using its lyrics, and was asked to attach the recording. No recording was supplied during this change, so the existing original electro-pop party loop remains. Do not claim the named recording has been added; incorporate the owner-supplied file when available.


Final validation: all seventeen regression suites passed, including actual simulated host-to-guest warning/strike/damage delivery. After a final visual improvement adding a pooled twelve-segment bright bolt core, `npm run check`, the complete hazards suite (including screenshots), and `git diff --check` passed again. The bolt core supplements the thin WebGL line so lightning remains visible at distance. No physical-device or production-network claim is made. GitHub push uses the existing Pages deployment workflow; reload after deployment. Song attachment remains the only pending part of this request.


## Full original K-pop-style party song — November 15, 2026

Owner replaced the pending commercial-song request with “make your own song,” explicitly wanting a substantial K-pop-style track. Two supplied YouTube screen recordings exceeded the executor's 32 MiB download limit; neither was downloaded, trimmed or incorporated. Those attachments are no longer a blocker. Created “Neon Overdrive,” a 120-second, 128 BPM original stereo instrumental, replacing the old 14.55-second generated hook. Ten sections: intro, verse 1, pre-chorus, chorus, dance break, verse 2, build, bridge, final chorus, outro. Layered original synth lead melody, syncopated bass, dance drums/claps/hats, fills/risers, strings/piano/bells/picked arpeggios, stereo delay/room reflections and loudness mastering. It has no sung vocals and is not either named commercial recording.

Source arrangement/production is scripts/compose-party.py. It uses deterministic NumPy/SciPy synthesis, FluidSynth/TimGM6mb instrument notes and FFmpeg mastering, producing a WAV, 160 kbps stereo MP3 and metadata under ignored reports/party-production/. Instrument credits and license text are in docs/PARTY_MUSIC.md and docs/licenses/TimGM6mb.txt. Runtime does not need the production tools or soundfont. The 2.4 MB MP3 is embedded as PARTY_MUSIC_DATA; PARTY_TRACK describes the sections. Current HTML is about 5.8 MiB. Decoded party audio uses about 42 MB at 44.1 kHz stereo; no full-song synthesis happens on the mobile browser. Existing menu/DnB music and all seven uploaded reaction clips remain.

Party decoding is asynchronous in musicReady after audio unlock. A playback source is created only while audible party music is active, using the shared event-time offset. New party events restart at their own timeline; pause/mute/end stop/disconnect the source, and resume/rejoin use current event time. Gain resets on source stop so resumed playback fades in from silence. Music volume, global mute/focus/pause and recorded-voice ducking remain. Party remains manual-only with existing tuning/host permissions; no gameplay/world/controls changes.

Updated extract:audio to export the song and track metadata, and check script to validate embedded MP3/section metadata. Extended music checks validate real decoded duration/stereo/peak and energy contrast across all ten sections, event-time starts/new-event restart, pause/resume/end cleanup and ducking for the actual uploaded Mickey scream. The old upgrades check now verifies stopped party sources on mute/pause, since a disconnected WebAudio graph can retain stale evaluated AudioParam values even when silent. The existing general music tests still measure actual analyser output on mute/pause. Initial focused checks exposed and corrected a duplicate insertion in engine-audio updates; final regression result follows. Current game remains dirtbike_wheelie_landing_fixed.html. Physical listening/genre preference and device performance should be owner-tested after deployment; no production-network verification is claimed.


Final validation: all seventeen suites passed, including expanded decoded-song/arrangement, lifecycle and voice-ducking checks. `npm run check`, `npm run extract:audio` and `git diff --check` passed. Exported MP3 matches the embedded recording; original menu/ride/reaction checks passed. Existing Pages workflow deploys the push; live deployment cannot be verified from this environment. Next useful step is owner listening in Enter → Debug → Natural disasters → Party mode, with Music volume up, after reload. No further uploaded recording is needed for this request.


## Dust on the lens and visible first-person hands — November 15, 2026 (draft)

Owner requested sand collecting on the camera in dust storms, then first-person handlebars/hands, then no exposed arm ends. Added a screen-space 2D canvas with 112 fixed grain descriptors, windblown streaks, small attached specks, a light sand wash and soft edge deposits. Buildup increases with local speed and gusts, fading near event end; central opacity stays modest. Resolution is capped at 1100x800 without DPR multiplication. Overlay has pointer-events:none and z-index 1, below HUD/touch controls. It applies only to active dust storms and clears on pause/menu/hidden/reset/space/event stop or changes; it does not change terrain dust physics or settings. Existing shared weather messages naturally enable it for each player, with each local rider's speed determining their lens buildup.

Changed the fixed frame-local first-person eye to (0,2.62,1.8), aiming at (0,2.05,-8), so both grips fit even in narrow portrait view. Helmet/torso remains hidden using existing upperBody visibility. No camera drag or look bob added. Bars now ease visually toward steering input (max .28rad); hands are transformed by the handlebar matrix so they stay on grips while turning, including visual bike damage transforms. Existing throttle wrist roll/elbow motion remains. First-person sleeve meshes extend from behind the camera to each glove and hide the short elbow-to-hand mesh, eliminating visible shoulder/elbow cut-off caps. The external articulated arm pose is unchanged; sleeve width/lower-arm visibility restore on leaving first person. Updated the existing fixed-camera regression expectation.

Validation underway/final result follows. A temporary Playwright preview driver outside the repo checked stationary versus speed24 buildup (~.16 vs .78), clear center pixels, cleanup across pause/menu/reset/other events/stop, first-person hand projections inside portrait bounds, hidden torso and real CDP mobile Gas input through the overlay, with no page errors. Preview screenshots are in ignored reports/camera-sand-*.png. An initial preview fixture incorrectly kept the game paused across its own cases; corrected the fixture, not gameplay. The broad regression run passed its first sixteen suites; its final simulated-room suite found damage carried over from earlier disaster cases into the lightning test (100 observed versus 50 expected). The test fixture now resets the guest rider before the lightning case; its focused rerun and final visual/syntax results follow. Current source remains dirtbike_wheelie_landing_fixed.html.

Owner explicitly said the published environment has a fresh draft and to not publish anything. These new changes remain local in the draft: do not push/deploy/publish unless subsequently authorized. No earlier changes were reapplied. Next useful step is owner reviewing sand opacity and the cockpit view in this draft, then deciding when to publish.

Final validation: the final continuous-sleeve preview, bike-visuals suite, syntax check and diff whitespace check passed. The broad run passed sixteen suites, and the final simulated-room suite passed after resetting its guest fixture before lightning, completing coverage of all seventeen suites. Mobile/first-person screenshots were inspected for readable sand coverage, visible grips and sleeves continuing outside the view. Changes remain uncommitted/unpublished in the draft as requested.


## Per-crash broken-bone counter — November 15, 2026 (draft)

Owner requested seeing how many bones were broken when crashing/ragdolling. Added a separate compact Bones broken badge, shown automatically during ragdoll even with Info closed. Top-center on desktop, lower beneath the top controls/weather notice on narrow mobile displays; pointer-events:none, accessible polite status. It updates only when text changes, hides in menus, returns with the same crash summary on resume, and clears on field repair/reset/new crash.

A Set tracks unique modeled bones across skull/neck/ribs/pelvis and left/right limb groups (54 total representative bones). Initial ejection severity contributes a chest-impact score; subsequent hard ragdoll terrain/rock/tree/ramp-wall contacts register the impacted body region based on incoming contact speed. The first solver contact pass records impacts; repeated hits at equal severity cannot recount the same bone, while harder hits can add more bones within a region. Contact speeds below 6m/s do not score a fracture. The scripted moon impact also contributes to the same tally. This is a per-player game score, not an anatomical physics overhaul; joint constraints, collision response, existing bike damage, uploaded voices, camera/sand and controls are preserved.

Added injuries suite for immediately visible score, actual hard/soft terrain contacts, duplicate suppression, severity differences, repair/reset/new-crash cleanup, menu hiding/resume, and mobile/landscape bounds. Registered it in the bundled runner (18 suites). Focused injuries checks and npm run check passed; full regression result follows. Current source remains dirtbike_wheelie_landing_fixed.html. All these changes and earlier sand/cockpit edits remain in the local draft; owner has not authorized publication or push.

Final validation: npm run check, git diff --check and all eighteen bundled regression suites passed on the final draft, including injuries, recorded reactions, shared hazards, cockpit visuals, mobile inputs and simulated room delivery. No commit, push, deployment or environment publication was performed.


## Startup fails after environment restart — November 15, 2026 (draft)

Owner reported “not loading” and could not identify whether the failing page was the chat preview or bookmark. Environment changed to ccarenv_b64_Y2NhcmVudl80NzhmMTJkYjFkNjA4MTkxYjFkYzU5MWY1ZDIxNDFkMQ. Existing edits from the published environment remain in the workspace; none were reapplied. No preview process was listening after restart. Started the existing server with PORT=3000 npm start, verified HTTP 200, keeping the server process running. Managed desktop guidance reserves ports such as 8000; PORT override is supported. No environment configuration was modified or published. Shared desktop/browser tools and open_cloud_preview are not available in this turn, so the original companion tab could not be inspected or opened; validation uses the real app in headless Chromium.

Reproduced a real unmocked startup failure: esm.sh is rejected by the environment proxy (ERR_TUNNEL_CONNECTION_FAILED); jsDelivr fallback fails browser certificate validation (ERR_CERT_AUTHORITY_INVALID), despite shell curl reaching it. Earlier deterministic tests substituted a local renderer and therefore did not catch this external startup dependency. Fixed the game by embedding the already-pinned, MIT-licensed Three.js 170 module from tests/fixtures/three.module.js as THREE_MODULE_DATA and importing its data URL. Removed external renderer downloads from startup. Still the same single distributable HTML, now including the engine as well as audio; multiplayer still needs its network services. Renderer license is docs/licenses/THREE.txt. All gameplay, controls, saved settings, audio and earlier draft features are preserved.

Added test-startup.mjs serving the actual unmodified HTML with all external HTTPS requests blocked, no renderer replacements or source instrumentation. It opens the real lobby, selects bike/map, starts riding and verifies W accelerates, with no page errors or external requests. Screenshot: reports/startup-without-network.png (inspected). npm run check now verifies bundled bytes against the pinned renderer. Registered startup in runner (19 suites). A direct file:// experiment was blocked by managed Chromium's administrator policy; no claim of file:// support is made, and the regression appropriately tests normal HTTP serving. An initial manual check used a nonexistent stage-riding CSS class; corrected the probe to the real menu-open state without changing game behavior. Full regression result follows.

Changes remain only in the draft, with no commit/push/deployment. The bookmark will not receive this fix until publication is authorized. Current source: dirtbike_wheelie_landing_fixed.html. Running preview in this task: port 3000; processes must be restarted after future environment changes. No generated public/share URL is available through the tools here.

Final validation: npm run check, git diff --check and all nineteen bundled suites passed, including the new unmodified startup/drive test with all external HTTPS downloads blocked. Preview server on port 3000 responds HTTP 200. No commit, push, network-policy change, environment publication or game deployment was performed.


## Authorized publication of latest game — November 15, 2026

Owner explicitly answered “Yes” to publishing the current draft to the bookmarked GitHub Pages game address. This supersedes the earlier no-publish restriction for these game changes. Cloud environment configuration publication is not involved. Release includes camera sand, visible/continuous first-person arms and steering/throttle hands, the broken-bone counter, bundled renderer/startup fix and their documentation/regression checks. Earlier world, bike, sound, party-song, wildlife, control and shared-event features are already in main and preserved.

Fetched origin/main and confirmed no remote divergence before release. All nineteen regression suites passed on this implementation in the preceding verification; fresh npm run check and git diff --check passed before committing. The unmodified latest game was reloaded and ridden in Chromium with external HTTPS blocked; first-person view, dust on the camera and injury tests were rechecked. The existing Pages workflow automatically publishes pushes to main when the HTML changes.

Deployment verification limitation: GitHub Actions API and the public github.io site return a network-proxy 403 in this environment. Git push is available. Do not describe the deployment as live solely from a successful push; link the bookmarked game and Actions workflow for owner verification if status remains inaccessible. Current source remains dirtbike_wheelie_landing_fixed.html.


Publication completed: game commit 388ecc344f7712808a932b5cc9d5a91005d57989 was pushed to main. Although api.github.com and github.io are blocked from this environment, the ordinary GitHub Actions workflow web page is accessible. Its embedded workflow data confirms run 43757316317 completed with WORKFLOW_RUN_CONCLUSION_SUCCESS in 29 seconds for that exact commit. Verified via https://github.com/blakewmumford-svg/DirtbikeGame/actions/runs/43757316317 . The updated game is published at https://blakewmumford-svg.github.io/DirtbikeGame/ . Direct gameplay on the public origin remains untested here; the same released HTML passed the unmocked local startup/drive checks. Owner should refresh/reopen the bookmarked page to discard its old loaded code. No environment configuration was published.


## Mobile Debug settings access — November 21, 2026

Owner resumed work and requested a button below Menu to open the settings on mobile too. Added a 44px-minimum Debug settings button on desktop/touch/controller-device layouts. It uses the existing openDebugSettings route, opens Debug directly and toggles it closed. Header Close is now touch-accessible without an Enter hint. The old collapsed tuner header is hidden in favor of this direct button. Button position follows Menu bounds on start/resize, and the settings panel starts below it and scrolls within the viewport. Opening settings releases touch holds. Guests can view the panel but existing host-only tuning/disaster permissions are unchanged.

Important source isolation: local main at a579d2f contains the paused, unpublished bent-limb checkpoint. Created mobile-debug-settings from the published remote main (2a48841) so this small update does not accidentally publish that unfinished refinement or the unimplemented boost request. The checkpoint remains preserved on local main. Work here changes only settings access/layout and README guidance.

Validation: npm run check, existing inputs suite and simulated-room suite passed. A temporary browser driver exercised actual taps/clicks at 390x844, 320x480, 844x390 and 1100x850: hidden in lobby, button below Menu with >=44px touch height, active Debug tab, visible Close, in-bounds scroll panel, repeated open/close, no page errors. Screenshots reports/debug-button-*.png inspected. Final check after adjusting panel spacing to actual button height and the unmocked startup suite are in progress; final result follows. Publication uses the existing authorized GitHub Pages workflow, without changing cloud environment configuration. Current source: dirtbike_wheelie_landing_fixed.html.

Final pre-release checks passed after the spacing adjustment: four-size tap/click preview, unmocked offline startup/drive, syntax and diff whitespace checks. Input and simulated-room suites passed, including guest read-only tuning/event controls. No new gameplay changes or pending limb/boost changes are included.

Publication verified: game commit e55a5aa5f47671dc778c36cff50a0ce5460cc987 was pushed to remote main. GitHub Pages run 44932524578 completed successfully: https://github.com/blakewmumford-svg/DirtbikeGame/actions/runs/44932524578 . The Debug button is deployed to the usual bookmarked address; users should reload the game. Paused bent-limb checkpoint and limited-boost request remain unpublished/unimplemented as described above. No environment configuration was published.

## GONK browser simulator

Start with [the GONK handoff for the next chat](docs/GONK_HANDOFF.md).

The latest 3D simulator lives at `gonk/simulator/index.html` and is published by the existing Pages workflow. The original V14 launcher and versioned page still use `gonk/index.html`. The simulator's README describes browser edits and local save-to-publish.


The simulator supports one-question voice input using the browser speech service. Pages runs simulated controller training every 30 minutes and saves the checkpoint as `gonk/simulator/training.json`. `node scripts/train-gonk.mjs 4` runs a short local batch using the same world and evaluator without WebGL. The save watcher can fast-forward training-only changes while preserving local simulator edits.

The yard view supports scrolling on phones and in full screen. Each hosted training batch now advances a simulated outing and saves a valid pose in the shared checkpoint. At startup the browser compares that pose with its local save and uses the newer valid one. Voice questions and transcripts are excluded from saved positions.

The woodland course extends the yard to around 59 simulated meters and includes slopes, boulders and two creek crossings. Hosted training keeps the previously saved weights and candidate count and scores them again on the extended course. The separate beginner robot uses the original controller seeds and trains only during the active viewing session. Removing it does not affect the main controller or mission.

Keep Tablet On is a saved browser preference. The toolbar shows the chosen On or Off setting, while the footer shows whether the browser has granted the actual wake lock. Other controls can request a fresh lock after fullscreen or permission changes without changing the preference. The simulator source is `gonk/simulator/index.html`.

### Multiple beginner robots — December 12, 2026

Main Gonkbot has a permanent camera button. **Create beginner** adds numbered robots with separate session-only controller training. Tap a beginner’s numbered button to delete it and **Go to that one** to follow it. Deleting the watched beginner returns the camera to Main Gonkbot. The beginners share the guide rover, selected drills, and typed, spoken, and automatic questions. The camera’s question panel shows the selected robot’s answer. The shared GitHub checkpoint and existing device keys still belong to Main Gonkbot.

The simulator is still `gonk/simulator/index.html`. The headless trainer retains the previous simulation rules, controller weights, candidate count, and saved mission as input to the next batch. The save watcher can continue to publish local simulator HTML edits from a synchronized, authenticated checkout.

### Wet terrain and contextual questions — December 12, 2026

The GONK creek now has animated water, darker wet bridge planks and muddy banks. Traction is sampled per wheel. Water reduces steering and acceleration grip, while mud applies additional drag and can pull a wheel off line. The HUD shows each wheel’s surface and ground speed. Questions about the yard, depth camera, balance, servos and wet terrain supplement V14’s original answers.

The map revision is `woodland-wet-v1`. It uses the same yard dimensions, waypoints and save keys as `woodland-v1`. Old poses resume at the same coordinates and waypoint, and scores are reevaluated using the saved controller and candidate count. Both the browser worker and headless trainer include two short wet-ground trials. Source remains `gonk/simulator/index.html`.

### Snowy ridge and beginner numbering — December 12, 2026

The far woodland loop now has snow and ice with separate grip and rolling resistance. The browser draws a bounded pool of individual tire prints on snow, including prints from beginners. A short ridge trial joins the existing wet-ground and yard trials. `woodland-winter-v1` carries forward the existing controller, candidate count, and saved coordinates and waypoint, then evaluates the controller on the updated course.

Beginner display numbers now stay consecutive after deletion. Internal IDs remain unique so the camera, questions, and asynchronous training stay with the original robot as its number changes. Main Gonkbot’s controller and position are independent of the beginner roster.

### Offset phone camera and continuous yard — December 12, 2026

Removed the Woodland Loop and Snowy Ridge signs from the continuous yard. The phone camera has one upper-right lens shared by the first-person view and the depth scan. The scan only receives returns inside its field of view, with the closest solid blocking objects farther behind it. The low gate uses camera clearance measurements. Follow and Yard cameras remain observer views for Main Gonkbot and beginners.

`woodland-phone-v1` reevaluates the existing saved controller using the new sensor geometry. The winter course, tire prints, beginner numbering, and existing save keys carry forward.

### Boulder contact and depth sensing — December 12, 2026

The outline of each boulder now determines collision for the body and wheels, the grapple sweep, and corner-phone-camera depth. Bounding boxes only narrow the initial search. The existing hitbox overlay draws the boulder mesh. Browser, worker, and hosted trainer share the same convex geometry. `woodland-rocks-v1` carries forward the controller, candidate count, and position before rescoring.

### Step Practice — December 12, 2026

Added a practice lane with staggered left and right bumps, three beveled 5 cm step-downs, and two low crossing beams. Tap **Step Practice** to send Main Gonkbot and any beginners into the drill. Releasing the guide rover exits the drill. Two dedicated training runs reward getting farther down the lane. `woodland-steps-v1` migrates the existing controller, position, and candidate count.

### GONK V15 face — December 13, 2026

The small robot face at `gonk/index.html` is V15. It adds an omega-shaped mouth with a slight tilt in Curious and Grumpy. Its shape stays fixed through the sound and blink animations. The original face is preserved in `gonk/v14/index.html` and is published at `gonk/v14/`. Pages also publishes the current face at `gonk/` and its versioned URL `gonk/v15/`.

The learning simulator now also shows V15’s cat mouth on Main Gonkbot and the beginners. It uses the same fixed outline and tilts slightly with the response mood. The change is after the simulator’s headless startup boundary, so both trainers use the same model and saved progress.

### Overnight training status — December 13, 2026

GitHub Actions still schedules training at minutes 17 and 47 every hour. Its actual start times can be delayed or skipped. The hosted trainer now raises the target after a gap, up to four batches and within its existing four-minute compute budget. It records the number completed in the checkpoint. The simulator training panel shows GitHub’s total, the last saved time in the device’s timezone, and how many candidates the last batch added.

### Immediate fall recovery — December 13, 2026

Main Gonkbot and beginners reset upright on the next 32 ms simulation step after a fall. The simulator records falls and impact, then tries the same spot, a nearby clear pose, and finally a clear workshop start pad. The drill and saved controller continue. The browser and GitHub trainers share the change under `woodland-quick-reset-v1`.

The simulator shows **Open GONK V15** beside answers that need a lookup. The link opens the current face in a new tab and leaves the simulator open. The browser renders this fallback after the trainer’s startup boundary.

### Balance Test — December 13, 2026

The Balance Test gives each live robot an individual platform and tracks a 20-second streak. The 25/50/100 beginner cases were verified at 26/51/101 unique platforms, including Main Gonkbot. Fell-off attempts restart on their own pad. The saved yard and active controller persist when entering or exiting the drill. The quick overview uses instanced models for distant beginners. The browser worker and hosted trainer evaluate the platform scenario under `woodland-balance-v1`.

### Saved beginners and Balance Test fixes — December 13, 2026

Beginner cards now watch robots. **Saved Robots** is the deletion surface and shows creation dates, ages, longest kept, and hosted candidate counts. Beginners are saved on creation and reload from browser storage with their local training and latest valid yard pose. A GitHub training pool rotates through 100 independent beginner slots. A saved robot checks its assigned slot for newer candidates and only adopts a stronger controller. The private roster is stored per browser and GitHub publishes the slot checkpoints.

Balance Test preserves Main Gonkbot’s deck height when interpolating between frames. The test checks both wheel footprints against the exact deck dimensions and shows the matching outline with **Show hitboxes**. Distant beginners retain their screen, eyes, mouth, legs, and wheels using instanced geometry. The model revision is `woodland-saved-robots-v1`.

Beginner robots now start temporary. A 650 ms hold on **Hold Save** stores the current controller and yard position, then assigns the robot a GitHub training slot if available. Temporary robots can be deleted directly from their cards. Existing saved robots remain in **Saved Robots**, which also handles their deletion.

**Saved Robots → Delete all beginners** clears the browser’s saved beginner records and removes every current beginner, including temporary robots. It leaves Main Gonkbot, his saved controller and position, and the main platform in Balance Test intact.

**Delete all beginner robots** is also available in the top robot toolbar. It opens the existing confirmation directly.
