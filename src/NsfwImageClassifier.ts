import * as tf from '@tensorflow/tfjs-node';
import * as nsfwjs from 'nsfwjs';
import {NSFWJS} from 'nsfwjs';
import {Tensor3D} from '@tensorflow/tfjs';
import sharp from 'sharp';
import decodeIco from 'decode-ico';
import {getModelConfig, ModelConfig} from 'app/config/model';

tf.enableProdMode();

const CLASSIFY_CONCURRENCY = 3;
const JPEG_SIGNATURE = Buffer.from([0xff, 0xd8, 0xff]);
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const BMP_SIGNATURE = Buffer.from('BM');
const GIF87A_SIGNATURE = Buffer.from('GIF87a');
const GIF89A_SIGNATURE = Buffer.from('GIF89a');
const RIFF_SIGNATURE = Buffer.from('RIFF');
const WEBP_SIGNATURE = Buffer.from('WEBP');
const ICO_SIGNATURE = Buffer.from([0x00, 0x00, 0x01, 0x00]);

type ImageFormat = 'jpeg' | 'png' | 'gif' | 'bmp' | 'webp' | 'ico';

function hasSignature(buffer: Buffer, signature: Buffer, offset = 0): boolean {
  return buffer.length >= offset + signature.length &&
    buffer.subarray(offset, offset + signature.length).equals(signature);
}

function detectFormat(buffer: Buffer): ImageFormat | undefined {
  if (hasSignature(buffer, JPEG_SIGNATURE)) return 'jpeg';
  if (hasSignature(buffer, PNG_SIGNATURE)) return 'png';
  if (hasSignature(buffer, GIF87A_SIGNATURE) || hasSignature(buffer, GIF89A_SIGNATURE)) return 'gif';
  if (hasSignature(buffer, BMP_SIGNATURE)) return 'bmp';
  if (hasSignature(buffer, RIFF_SIGNATURE) && hasSignature(buffer, WEBP_SIGNATURE, 8)) return 'webp';
  if (hasSignature(buffer, ICO_SIGNATURE)) return 'ico';
  return undefined;
}

export class NsfwImageClassifier {
  #modelPromise?: Promise<NSFWJS>;
  #config?: ModelConfig;

  async classify(imageBuffer: Buffer) {
    const config = this.#getConfig();
    const [modelResult, imageResult] = await Promise.allSettled([
      this.#getModel(),
      this.#decodeAny(imageBuffer),
    ]);

    if (modelResult.status === 'rejected') {
      if (imageResult.status === 'fulfilled') imageResult.value.dispose();
      throw modelResult.reason;
    }
    if (imageResult.status === 'rejected') throw imageResult.reason;

    const model = modelResult.value;
    let image = imageResult.value;
    try {
      if (image.shape[0] !== config.size || image.shape[1] !== config.size) {
        // Resizing and normalization are linear, so resizing the decoded tensor
        // first preserves the model input while avoiding a full-resolution div.
        // NSFWJS sees a model-sized tensor and skips its own resize pass.
        const resized = tf.tidy(() =>
          tf.image.resizeBilinear(image, [config.size, config.size], true)
        );
        image.dispose();
        image = resized;
      }

      const predictions = await model.classify(image);
      return this.#transformData(predictions);
    } finally {
      image.dispose();
    }
  }

  async warmUp(): Promise<void> {
    // nsfwjs.load() also performs a dummy prediction to compile the model ops.
    await this.#getModel();
  }

  classifyMany(imagesBuffers: Buffer[]) {
    const tasks = imagesBuffers.map(buffer => () => this.classify(buffer));
    return this.#runWithLimit(tasks, CLASSIFY_CONCURRENCY);
  }

  #getConfig(): ModelConfig {
    if (!this.#config) this.#config = getModelConfig();
    return this.#config;
  }

  #getModel(): Promise<NSFWJS> {
    if (!this.#modelPromise) {
      const config = this.#getConfig();
      // Cache the in-flight promise, not only the resolved model, so concurrent
      // cold requests cannot load duplicate copies of the weights.
      this.#modelPromise = nsfwjs.load(config.url, {
        size: config.size,
        type: config.type,
      }).catch(error => {
        this.#modelPromise = undefined;
        throw error;
      });
    }

    return this.#modelPromise;
  }

  // Use magic bytes rather than filenames or client-provided MIME types. The
  // native path avoids an extra sharp metadata pass for JPEG/PNG/GIF/BMP.
  // Unknown formats retain the previous sharp fallback behavior.
  async #decodeAny(buffer: Buffer): Promise<Tensor3D> {
    const format = detectFormat(buffer);

    if (format === 'png' || format === 'jpeg' || format === 'gif' || format === 'bmp') {
      // expandAnimations=false selects the first GIF frame and returns a 3D tensor.
      return (await tf.node.decodeImage(buffer, 3, 'int32', false)) as Tensor3D;
    }

    if (format === 'ico') return this.#decodeIco(buffer);
    return this.#decodeWithSharp(buffer);
  }

  async #decodeWithSharp(buffer: Buffer): Promise<Tensor3D> {
    const {data, info} = await sharp(buffer)
      .toColourspace('srgb')
      .removeAlpha()
      .raw()
      .toBuffer({resolveWithObject: true});

    return tf.tensor3d(data, [info.height, info.width, 3], 'int32');
  }

  async #decodeIco(buffer: Buffer): Promise<Tensor3D> {
    const frames = decodeIco(buffer);
    if (frames.length === 0) throw new Error('ICO contains no images');

    // Multi-size icons use the largest available frame for classification.
    const frame = frames.reduce((largest, candidate) =>
      candidate.width * candidate.height > largest.width * largest.height ? candidate : largest
    );
    const data = Buffer.from(frame.data.buffer, frame.data.byteOffset, frame.data.byteLength);

    // PNG icon frames contain an encoded PNG; BMP icon frames contain raw RGBA.
    // Treating the latter as an encoded image makes common BMP-based ICOs fail.
    const source = frame.type === 'png'
      ? sharp(data)
      : sharp(data, {raw: {width: frame.width, height: frame.height, channels: 4}});
    const {data: pixels, info} = await source
      .toColourspace('srgb')
      .removeAlpha()
      .raw()
      .toBuffer({resolveWithObject: true});

    return tf.tensor3d(pixels, [info.height, info.width, 3], 'int32');
  }

  #transformData(data: { className: string; probability: number }[]): Record<string, number> {
    const result: Record<string, number> = {};

    for (const item of data) {
      result[item.className.toLowerCase()] = item.probability;
    }

    return result;
  }

  async #runWithLimit<T>(tasks: (() => Promise<T>)[], concurrency: number): Promise<T[]> {
    if (tasks.length === 0) return [];

    const results: T[] = new Array(tasks.length);
    let cursor = 0;

    const worker = async () => {
      while (cursor < tasks.length) {
        const i = cursor++;
        results[i] = await tasks[i]();
      }
    };

    const workerCount = Math.min(concurrency, tasks.length);
    await Promise.all(Array.from({length: workerCount}, () => worker()));

    return results;
  }
}
