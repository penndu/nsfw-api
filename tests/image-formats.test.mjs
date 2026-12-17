import 'module-alias/register';
import '../build/util-polyfill.js';

import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import test from 'node:test';
import sharp from 'sharp';

const {NsfwImageClassifier} = await import('../build/NsfwImageClassifier.js');
const require = createRequire(import.meta.url);
const nsfwjs = require('nsfwjs');
const tf = require('@tensorflow/tfjs-node');

const WIDTH = 64;
const HEIGHT = 64;
const CLASSES = ['drawing', 'hentai', 'neutral', 'porn', 'sexy'];

function makePixels(width, height) {
  const pixels = Buffer.allocUnsafe(width * height * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 3;
      pixels[offset] = (x * 31 + y * 17) & 255;
      pixels[offset + 1] = (x * 13 + y * 29) & 255;
      pixels[offset + 2] = (x * 7 + y * 11) & 255;
    }
  }
  return pixels;
}

function makeBmp(width, height, pixels) {
  const rowSize = Math.floor((24 * width + 31) / 32) * 4;
  const pixelBytes = rowSize * height;
  const bmp = Buffer.alloc(54 + pixelBytes);
  bmp.write('BM', 0);
  bmp.writeUInt32LE(bmp.length, 2);
  bmp.writeUInt32LE(54, 10);
  bmp.writeUInt32LE(40, 14);
  bmp.writeInt32LE(width, 18);
  bmp.writeInt32LE(height, 22);
  bmp.writeUInt16LE(1, 26);
  bmp.writeUInt16LE(24, 28);
  bmp.writeUInt32LE(pixelBytes, 34);

  for (let y = 0; y < height; y++) {
    const sourceY = height - 1 - y;
    for (let x = 0; x < width; x++) {
      const source = (sourceY * width + x) * 3;
      const target = 54 + y * rowSize + x * 3;
      bmp[target] = pixels[source + 2];
      bmp[target + 1] = pixels[source + 1];
      bmp[target + 2] = pixels[source];
    }
  }
  return bmp;
}

function makeIco(entries) {
  const header = Buffer.alloc(6 + entries.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  let offset = header.length;
  const payloads = [];

  entries.forEach((entry, index) => {
    const base = 6 + index * 16;
    header.writeUInt8(entry.width === 256 ? 0 : entry.width, base);
    header.writeUInt8(entry.height === 256 ? 0 : entry.height, base + 1);
    header.writeUInt16LE(1, base + 4);
    header.writeUInt16LE(32, base + 6);
    header.writeUInt32LE(entry.data.length, base + 8);
    header.writeUInt32LE(offset, base + 12);
    payloads.push(entry.data);
    offset += entry.data.length;
  });

  return Buffer.concat([header, ...payloads]);
}

function makeBmpIco(width, height, pixels) {
  const maskRowSize = Math.floor((width + 31) / 32) * 4;
  const dib = Buffer.alloc(40 + width * height * 4 + maskRowSize * height);
  dib.writeUInt32LE(40, 0);
  dib.writeInt32LE(width, 4);
  dib.writeInt32LE(height * 2, 8); // ICO DIB height includes the AND mask.
  dib.writeUInt16LE(1, 12);
  dib.writeUInt16LE(32, 14);

  for (let y = 0; y < height; y++) {
    const sourceY = height - 1 - y;
    for (let x = 0; x < width; x++) {
      const source = (sourceY * width + x) * 3;
      const target = 40 + (y * width + x) * 4;
      dib[target] = pixels[source + 2];
      dib[target + 1] = pixels[source + 1];
      dib[target + 2] = pixels[source];
      dib[target + 3] = 255;
    }
  }

  return makeIco([{width, height, data: dib}]);
}

const pixels = makePixels(WIDTH, HEIGHT);
const source = sharp(pixels, {raw: {width: WIDTH, height: HEIGHT, channels: 3}});
const png = await source.clone().png().toBuffer();
const jpeg = await source.clone().jpeg({quality: 95}).toBuffer();
const grayscalePng = await source.clone().grayscale().png().toBuffer();
const smallPng = await sharp(makePixels(32, 32), {
  raw: {width: 32, height: 32, channels: 3},
}).png().toBuffer();
const fixtures = {
  jpeg,
  jpg: jpeg, // JPEG and JPG share the same signature and decoder.
  png,
  gif: await source.clone().gif().toBuffer(),
  bmp: makeBmp(WIDTH, HEIGHT, pixels),
  ico: makeIco([{width: WIDTH, height: HEIGHT, data: png}]),
  'ico-bmp': makeBmpIco(WIDTH, HEIGHT, pixels),
  'ico-grayscale': makeIco([{width: WIDTH, height: HEIGHT, data: grayscalePng}]),
  'ico-multi': makeIco([
    {width: 32, height: 32, data: smallPng},
    {width: WIDTH, height: HEIGHT, data: png},
  ]),
  webp: await source.clone().webp({lossless: true}).toBuffer(),
};

function assertPredictions(result) {
  assert.deepEqual(Object.keys(result).sort(), CLASSES);
  const values = Object.values(result);
  assert.equal(values.length, 5);
  for (const value of values) {
    assert.equal(Number.isFinite(value), true);
    assert.equal(value >= 0 && value <= 1, true);
  }
  assert.ok(Math.abs(values.reduce((sum, value) => sum + value, 0) - 1) < 1e-5);
}

let classifier;

test('cold concurrent requests share one model and every supported format classifies', async () => {
  const originalLoad = nsfwjs.load;
  let loadCount = 0;
  nsfwjs.load = (...args) => {
    loadCount++;
    return originalLoad(...args);
  };

  classifier = new NsfwImageClassifier();
  const results = {};
  try {
    const firstFormats = ['jpeg', 'png', 'webp'];
    const firstResults = await Promise.all(
      firstFormats.map(format => classifier.classify(fixtures[format]))
    );
    firstFormats.forEach((format, index) => {
      results[format] = firstResults[index];
    });
    assert.equal(loadCount, 1, 'cold requests must share the in-flight model load');

    for (const format of ['jpg', 'gif', 'bmp', 'ico', 'ico-bmp', 'ico-grayscale', 'ico-multi']) {
      results[format] = await classifier.classify(fixtures[format]);
    }
  } finally {
    nsfwjs.load = originalLoad;
  }

  for (const [format, result] of Object.entries(results)) {
    assertPredictions(result, format);
  }
  assert.equal(Object.keys(results).length, 10);
  assert.deepEqual(results['ico-multi'], results.ico, 'multi-size ICO must use its largest frame');
});

test('corrupt images and empty ICO files are rejected', async () => {
  await assert.rejects(() => classifier.classify(Buffer.from('not an image')));
  await assert.rejects(
    () => classifier.classify(Buffer.from([0, 0, 1, 0, 0, 0])),
    /ICO contains no images/
  );
});

test('decoded tensors are disposed when inference fails', async () => {
  const originalClassify = nsfwjs.NSFWJS.prototype.classify;
  const tensorCount = tf.memory().numTensors;
  nsfwjs.NSFWJS.prototype.classify = async () => {
    throw new Error('simulated inference failure');
  };

  try {
    await assert.rejects(() => classifier.classify(png), /simulated inference failure/);
    assert.equal(tf.memory().numTensors, tensorCount);
  } finally {
    nsfwjs.NSFWJS.prototype.classify = originalClassify;
  }
});

test('decoded tensors are disposed when model loading fails', async () => {
  const originalLoad = nsfwjs.load;
  const failingClassifier = new NsfwImageClassifier();
  const tensorCount = tf.memory().numTensors;
  nsfwjs.load = async () => {
    throw new Error('simulated model load failure');
  };

  try {
    await assert.rejects(() => failingClassifier.classify(png), /simulated model load failure/);
    assert.equal(tf.memory().numTensors, tensorCount);
  } finally {
    nsfwjs.load = originalLoad;
  }
});

test('model metadata keeps mid and legacy InceptionV3 deployments compatible', async () => {
  const {getModelConfig} = await import('../build/config/model.js');
  const previous = {
    url: process.env.MODEL_URL,
    size: process.env.MODEL_SIZE,
    type: process.env.MODEL_TYPE,
  };

  try {
    delete process.env.MODEL_SIZE;
    delete process.env.MODEL_TYPE;

    process.env.MODEL_URL = 'file://models/mid/';
    assert.deepEqual(getModelConfig(), {size: 224, type: 'graph', url: 'file://models/mid/'});

    process.env.MODEL_URL = 'file://models/default/';
    assert.deepEqual(getModelConfig(), {size: 299, type: 'layers', url: 'file://models/default/'});

    process.env.MODEL_URL = 'file://models/min/';
    assert.deepEqual(getModelConfig(), {size: 299, type: 'layers', url: 'file://models/min/'});

    process.env.MODEL_URL = 'file://models/small/';
    assert.deepEqual(getModelConfig(), {size: 224, type: 'layers', url: 'file://models/small/'});
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      const envName = {url: 'MODEL_URL', size: 'MODEL_SIZE', type: 'MODEL_TYPE'}[key];
      if (value === undefined) delete process.env[envName];
      else process.env[envName] = value;
    }
  }
});
