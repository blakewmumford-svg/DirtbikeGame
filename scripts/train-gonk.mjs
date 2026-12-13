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
const batches = process.argv.includes('--catch-up') ? Math.max(1, Math.min(4, elapsedSlots)) : 1;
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
writeFileSync(checkpoint, JSON.stringify({
  schema: 1, model, trainedAt: new Date().toISOString(),
  batchCandidates: state.round - startingRound, state, mission
}, null, 2) + '\n');
console.log('Saved candidate ' + state.round + ' with best score ' + state.score.toFixed(2));
