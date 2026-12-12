import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const repo = fileURLToPath(new URL('../', import.meta.url));
const simulator = 'gonk/simulator/index.html';
const destination = 'refs/heads/main';
const git = (...args) => execFileSync('git', args, {
  cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']
}).trim();
const fingerprint = html => createHash('sha256').update(html).digest('hex');
const committedSimulator = () => execFileSync('git', ['show', 'HEAD:' + simulator], { cwd: repo, encoding: 'utf8' });

function includePublishedTraining(previous,remote) {
  if (git('merge-base', previous, remote) !== previous) return false;
  const changed = git('diff', '--name-only', previous, remote).split('\n').filter(Boolean);
  if (!changed.length || changed.some(path => path !== 'gonk/simulator/training.json')) return false;
  git('merge', '--ff-only', remote);
  return true;
}

function fetchPublishedHead() {
  git('fetch', 'origin', destination);
  return git('rev-parse', 'FETCH_HEAD');
}

async function run() {
  let publishedHead = fetchPublishedHead();
  if (git('rev-parse', 'HEAD') !== publishedHead) {
    throw Error('Start from a checkout at origin/main. The watcher publishes only simulator saves.');
  }
  let expectedHead = publishedHead;
  let saved = fingerprint(committedSimulator());
  let previous = saved;
  let stableSince = Date.now();
  console.log('Watching gonk/simulator/index.html. Press Ctrl+C to stop.');
  while (true) {
    await delay(750);
    if (git('rev-parse', 'HEAD') !== expectedHead) {
      throw Error('Another commit was made in this checkout. The watcher stopped to keep that commit out of the automatic push.');
    }

    if (expectedHead !== publishedHead) {
      const remote = fetchPublishedHead();
      if (remote === expectedHead) {
        publishedHead = remote;
      } else if (remote === publishedHead) {
        git('push', 'origin', 'HEAD:' + destination);
        publishedHead = expectedHead;
      } else {
        throw Error('GitHub main changed. The local save is committed. Sync the checkout before restarting the watcher.');
      }
      console.log('Saved to GitHub at ' + publishedHead.slice(0, 8) + '. Pages will deploy it.');
      continue;
    }

    let html;
    try {
      html = readFileSync(new URL('../' + simulator, import.meta.url), 'utf8');
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    const current = fingerprint(html);
    if (current !== previous) {
      previous = current;
      stableSince = Date.now();
      continue;
    }
    if (current === saved || Date.now() - stableSince < 1500) continue;
    if (!/^<!doctype html>/i.test(html.trimStart()) || !/<\/html>\s*$/i.test(html)) continue;
    const remote = fetchPublishedHead();
    if (remote !== publishedHead) {
      if (!includePublishedTraining(publishedHead, remote)) {
        throw Error('GitHub main changed. Your saved file is still in this checkout. Sync before restarting the watcher.');
      }
      expectedHead = publishedHead = remote;
    }
    if (fingerprint(readFileSync(new URL('../' + simulator, import.meta.url), 'utf8')) !== current) continue;
    git('commit', '--only', '-m', 'Save GONK simulator', '--', simulator);
    expectedHead = git('rev-parse', 'HEAD');
    saved = fingerprint(committedSimulator());
  }
}

run().catch(error => {
  console.error(error.stderr?.trim() || error.message);
  process.exitCode = 1;
});
