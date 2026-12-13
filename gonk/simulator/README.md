# GONKbot Motion Lab

The simulator is at [GONKbot Motion Lab](https://blakewmumford-svg.github.io/DirtbikeGame/gonk/simulator/). The simulator sends questions that need a lookup to [GONK V15](https://blakewmumford-svg.github.io/DirtbikeGame/gonk/v15/).

GitHub Pages deploys automatically when a commit changes the simulator on `main`. To edit from a browser, use [GitHub's editor](https://github.com/blakewmumford-svg/DirtbikeGame/edit/main/gonk/simulator/index.html) and choose **Commit changes**.

To publish automatically from local file saves, run `node scripts/watch-gonk-publish.mjs` in an authenticated checkout at `origin/main`. Leave it running while editing `gonk/simulator/index.html`. It commits that file after the save settles and pushes to `main`. Stop it with Ctrl+C. If the remote branch moves independently, sync the checkout and restart the watcher. A failed push leaves your commit in the checkout.

Tap **Ask GONK**, then **Talk**, in Chrome to ask one spoken question. The browser may use its speech recognition service. The simulator sends no question audio or transcript to GitHub.

GitHub Actions schedules simulator training every 30 minutes and publishes its saved progress with the simulator. A normal batch evaluates up to 60 candidates. A late run can target up to four batches within its compute budget. The best score and settings are stored in `training.json`. Each run also advances and saves a simulated yard position. On open, the page can resume from the newer GitHub run or its last saved device position. GitHub can delay scheduled runs. The simulator also keeps separate local training progress in browser storage.

The woodland loop extends the course beyond the original yard. Training now rewards progress into the woodland as well as following, balance, and obstacle avoidance. When the course changes, the trainer keeps the saved controller and candidate count and measures it against the new terrain.

**Create beginner** starts a temporary robot with the original controller settings. Hold **Save** on its card to keep it in this browser. Use **Go to that one** to watch it. Temporary robots can be deleted from their cards. Open **Saved Robots** for creation dates, age, GitHub training progress, and deletion of saved robots. Up to 100 saved beginners per browser follow separate GitHub training slots. GitHub rotates through those slots while your device is off, and each beginner can adopt its slot’s stronger controller when you return. Your private roster and its yard poses are saved in your browser. Tap **Main Gonkbot** to return to the permanent main robot.

Both creek crossings have slick planks, muddy banks, and shallow water. Each wheel samples its own contact surface. Water reduces steering grip, while mud increases drag and can still make the tires slip. Watch the terrain badge or open the readouts for each wheel’s surface and the robot’s ground speed. The trainer includes short wet-ground trials alongside its normal yard trials.

Try asking Gonkbot what’s under its wheels, why wet ground is slippery, how it balances, or what its depth camera sees ahead. These answers use the simulator’s state and built-in knowledge and work alongside the original V14 answers.

The far end of the woodland loop has a snowy ridge with patches of bare ice. Snow adds rolling resistance and holds twin tread prints from the robots’ wheels. Ice has less traction and leaves no print. Beginner labels follow the current roster, so creating a robot with four beginners remaining gives it number five. Each robot keeps its own training as the labels change.

**Phone camera** uses the lens in the upper-right corner of Gonkbot’s screen. The simulated depth scan shares that lens position and follows the robot’s tilt. The outside views remain available for watching the robot and the course.

Boulder contacts and phone depth readings use the visible faceted rock shapes. **Show hitboxes** draws those same shapes so you can see the clearance around the rocks.

**Step Practice** starts GONK in a separate lane with staggered wheel bumps, a ramp up to three low step-downs, and two low crossing beams. The trainer evaluates straight and slightly angled starts in this lane and rewards reaching the end.

Check the **GitHub training** readout for the total candidates, the last saved time in your timezone, and how many candidates that batch added. The device can be off while GitHub trains.

After a fall, GONK gets upright on the next simulation step and continues the current activity. When blocked, he uses a nearby clear spot or a clear workshop start pad. Falls still count during training.

**Balance Test** gives Main Gonkbot and each beginner one raised platform. Each robot tries to stay on its own platform for 20 seconds through small disturbances. A fall resets that attempt on the same platform. Creating and deleting beginners updates the platform count. **Exit Balance Test** returns to the saved yard activity. Both the browser and GitHub trainers score a platform trial.
