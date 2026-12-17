import 'module-alias/register';
import '../build/util-polyfill.js';

import {readFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import sharp from 'sharp';

const {NsfwImageClassifier} = await import('../build/NsfwImageClassifier.js');
const {getModelConfig} = await import('../build/config/model.js');
const tf = await import('@tensorflow/tfjs-node');
const packageVersion = name => JSON.parse(readFileSync(
  new URL(`../node_modules/${name}/package.json`, import.meta.url),
  'utf8'
)).version;

const size = Number(process.env.BENCHMARK_SIZE) || 1600;
const iterations = Number(process.env.BENCHMARK_ITERATIONS) || 5;
const format = process.env.BENCHMARK_FORMAT || 'jpeg';

const pixels = Buffer.allocUnsafe(size * size * 3);
for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const offset = (y * size + x) * 3;
    pixels[offset] = (x * 31 + y * 17) & 255;
    pixels[offset + 1] = (x * 13 + y * 29) & 255;
    pixels[offset + 2] = (x * 7 + y * 11) & 255;
  }
}

let encoder = sharp(pixels, {raw: {width: size, height: size, channels: 3}});
if (format === 'jpeg') encoder = encoder.jpeg({quality: 90});
else if (format === 'png') encoder = encoder.png();
else if (format === 'webp') encoder = encoder.webp({lossless: true});
else throw new Error('BENCHMARK_FORMAT must be jpeg, png, or webp');

const input = await encoder.toBuffer();
const classifier = new NsfwImageClassifier();

const coldStart = performance.now();
await classifier.classify(input);
const coldMs = performance.now() - coldStart;

const samplesMs = [];
let predictions;
for (let i = 0; i < iterations; i++) {
  const start = performance.now();
  predictions = await classifier.classify(input);
  samplesMs.push(performance.now() - start);
}

const result = {
  runtime: {
    node: process.version,
    nsfwjs: packageVersion('nsfwjs'),
    tfjsNode: packageVersion('@tensorflow/tfjs-node'),
    sharp: sharp.versions.sharp,
  },
  model: getModelConfig(),
  workload: {format, width: size, height: size, bytes: input.length, iterations},
  coldMs,
  samplesMs,
  meanMs: samplesMs.reduce((sum, value) => sum + value, 0) / samplesMs.length,
  minMs: Math.min(...samplesMs),
  maxMs: Math.max(...samplesMs),
  tensorCount: tf.memory().numTensors,
  predictions,
};

console.log(JSON.stringify(result, null, 2));
