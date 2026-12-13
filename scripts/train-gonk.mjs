import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { constants, createContext, runInContext } from 'node:vm';

const simulator = new URL('../gonk/simulator/index.html', import.meta.url);
const checkpoint = new URL('training.json', simulator);
const html = readFileSync(simulator, 'utf8');
const engine = html.match(/<script id="three-engine">([\s\S]*?)<\/script>/)?.[1];
const main = html.match(/<script>\s*'use strict';([\s\S]*?)<\/script>/)?.[1];
if (!engine || !main) throw Error('Could not find the simulator and its bundled 3D engine.');

const beforeRender = main.indexOf('let demo=setup(');
if (beforeRender === -1) throw Error('Could not find the simulator startup boundary.');

// Initialize the same collision world and deterministic gravel used on the live page.
// The training evaluator only needs geometry and simulation math. Skip WebGL and paint.
const simulation = main.slice(0, beforeRender)
  .replace(/let renderer;[\s\S]*?(?=const scene =)/, 'const renderer = null;\n')
  .replace(/const texture=\(w,h,paint\)=>\{[\s\S]*?\n\};/, 'const texture=()=>new THREE.Texture();');
const vm = createContext(constants.DONT_CONTEXTIFY);
vm.console = { warn() {} };
vm.document = { getElementById: () => null };
runInContext(engine, vm, { filename: 'three.js' });
runInContext(simulation, vm, { filename: 'gonk/simulator/index.html' });
const slotCount = runInContext('beginnerTrainingSlots', vm);
const model = createHash('sha256').update(simulation).digest('hex');
let saved;
try {
  saved = JSON.parse(readFileSync(checkpoint, 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const batchSize = Number(process.argv[2] ?? 60);
if (!Number.isInteger(batchSize) || batchSize < 1 || batchSize > 2000) {
  throw Error('Candidate count must be an integer from 1 to 2000.');
}
const fresh = runInContext('fresh()', vm);
const hosted = process.argv.includes('--catch-up');
const weights = saved?.state?.weights;
const valid = Array.isArray(weights) && weights.length === fresh.weights.length && weights.every(Number.isFinite);
vm.trainingState = valid && saved.schema === 1 && saved.model === model
  ? saved.state
  : { ...fresh, round:valid&&Number.isSafeInteger(saved.state.round)?saved.state.round:0, weights:valid?weights:fresh.weights };

// GitHub can skip or delay scheduled starts. Make up the missed work in the
// next run, within the existing four-minute compute budget.
const halfHour = 30 * 60 * 1000;
const lastSave = Date.parse(saved?.trainedAt);
const elapsedSlots = Number.isFinite(lastSave) ? Math.floor((Date.now() - lastSave) / halfHour) : 1;
const batches = hosted ? Math.max(1, Math.min(4, elapsedSlots)) : 1;
const limit = Math.min(2000, batchSize * batches);
const startingRound = vm.trainingState.round;
console.log('Training budget: ' + limit + ' candidates across ' + batches + ' batch' + (batches === 1 ? '' : 'es'));
const start = performance.now();
for (let i = 0; i < limit; i++) {
  vm.trainingState = runInContext('evaluateCandidate(trainingState)', vm);
  if (performance.now() - start > 240_000) break;
}
const state = vm.trainingState;
if (!Number.isSafeInteger(state.round) || state.round < 1 || !Number.isFinite(state.score)) {
  throw Error('Training did not produce a usable checkpoint.');
}
vm.hostedMission = saved?.mission ?? null;
const mission = runInContext('advanceHostedMission(hostedMission, trainingState.weights)', vm);
if (!mission) throw Error('Training produced no usable yard position.');

// Device rosters stay private. Each slot is a separately evolving controller
// that a saved robot can follow while its browser is closed.
const priorPool = saved?.beginners;
const slots = Array.from({length: slotCount}, (_, index) => priorPool?.slots?.[index] ?? null);
let cursor = Number.isSafeInteger(priorPool?.cursor) && priorPool.cursor >= 0
  ? priorPool.cursor % slotCount : 0;
if (hosted) {
  const beginnerStart = performance.now();
  let baseline;
  for (let evaluated = 0; evaluated < slotCount; evaluated++) {
    const prior = slots[cursor];
    const valid = prior?.weights?.length === fresh.weights.length && prior.weights.every(Number.isFinite)
      && Number.isSafeInteger(prior.round) && prior.round >= 0;
    vm.beginnerState = valid ? {...prior, weights: [...prior.weights]}
      : {...fresh, weights: [...fresh.weights], lineage: cursor + 1};
    if (!valid || prior.model !== model) {
      baseline ??= runInContext('averageScore(fresh().weights)', vm);
      const score = valid ? runInContext('averageScore(beginnerState.weights)', vm) : baseline;
      Object.assign(vm.beginnerState, {map: fresh.map, lineage: cursor + 1, initial: baseline, score});
    }
    slots[cursor] = {...runInContext('evaluateCandidate(beginnerState)', vm), model, savedAt: new Date().toISOString()};
    cursor = (cursor + 1) % slotCount;
    if (performance.now() - beginnerStart > 95_000) break;
  }
}

writeFileSync(checkpoint, JSON.stringify({
  schema: 1, model, trainedAt: new Date().toISOString(),
  batchCandidates: state.round - startingRound, state, mission,
  beginners: {cursor, slots}
}, null, 2) + '\n');
console.log('Saved candidate ' + state.round + ' with best score ' + state.score.toFixed(2));
