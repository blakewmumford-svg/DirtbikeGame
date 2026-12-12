# GONKbot Motion Lab

The simulator is at [GONKbot Motion Lab](https://blakewmumford-svg.github.io/DirtbikeGame/gonk/simulator/). The original [GONK V14](https://blakewmumford-svg.github.io/DirtbikeGame/gonk/v14/) has its own link.

GitHub Pages deploys automatically when a commit changes the simulator on `main`. To edit from a browser, use [GitHub's editor](https://github.com/blakewmumford-svg/DirtbikeGame/edit/main/gonk/simulator/index.html) and choose **Commit changes**.

To publish automatically from local file saves, run `node scripts/watch-gonk-publish.mjs` in an authenticated checkout at `origin/main`. Leave it running while editing `gonk/simulator/index.html`. It commits that file after the save settles and pushes to `main`. Stop it with Ctrl+C. If the remote branch moves independently, sync the checkout and restart the watcher. A failed push leaves your commit in the checkout.

The simulator saves its training scores in browser storage.
