# NSFW API

[![build](https://github.com/arnidan/nsfw-api/actions/workflows/build.yml/badge.svg)](https://github.com/arnidan/nsfw-api/actions/workflows/build.yml)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](https://www.typescriptlang.org/)

Security notes (including the Dependabot `tar` advisory triage): [SECURITY.md](SECURITY.md)

Wrapper around [NSFWJS](https://github.com/infinitered/nsfwjs) to provide API.

## Usage

### Docker

Docker builds support two current models bundled with NSFWJS 4.4.0:

* `modelType=mid` (default): MobileNetV2Mid, Graph Model, 224×224, about 4.2 MB and the upstream documented ~93% accuracy.
* `modelType=small`: MobileNetV2, Layers Model, 224×224, about 2.6 MB and ~90% accuracy for the slim image.

```sh
docker build --build-arg modelType=mid -t nsfw-api .
docker run -p 3000:3000 nsfw-api
```

The previous InceptionV3 models remain available as `modelType=default` (full) and `modelType=min` (quantized). Model type and input size are detected from each local `model.json`, so existing custom builds using those names remain valid.

<details>
    <summary>docker-compose.yml example</summary>

```yaml
version: "3.9"

services:
  nsfw-api:
    image: "ghcr.io/arnidan/nsfw-api:latest"
    ports:
      - "3000:3000"
    restart: always
```

</details>

### Manual deploy

1. Clone the repo.
2. Run `yarn --ignore-engines` (`nsfwjs@4.4.0` declares an exact Node engine instead of a compatible range).
3. Run `yarn build`.
4. Run `MODEL_URL=file://models/mid/ yarn start`.

The app listens on port 3000 after the model has loaded and its warm-up prediction has completed.

## Model compatibility

The API endpoints and five-class JSON response are unchanged. **Prediction values are not backward-compatible between InceptionV3 and MobileNetV2/Mid**: deployments that use probability thresholds must recalibrate them against their own validation set. Do not treat the upstream accuracy figures as a guarantee for a specific dataset.

To explicitly run the previous full model:

```sh
MODEL_URL=file://models/default/ yarn start
```

`MODEL_SIZE` and `MODEL_TYPE` remain available as manual overrides, but normally are not needed for local models. Node 22 is recommended; the existing utility polyfill also covers the TensorFlow.js APIs removed in Node 24. TensorFlow.js stays on the latest stable 4.22.0 rather than the 4.23 release candidate.

## Supported image formats

Format detection uses file signatures rather than filename extensions or client-provided MIME types.

| Input | Decoder and behavior |
| --- | --- |
| JPEG / JPG | TensorFlow.js native decoder; both extensions are the same binary format |
| PNG | TensorFlow.js native decoder |
| GIF | First frame |
| BMP | TensorFlow.js native decoder |
| ICO | Largest embedded frame; both PNG-compressed icons and raw BMP/DIB icons are supported |
| WEBP | sharp decoder; first frame for animated WebP |

Alpha is removed before inference. Other formats supported by sharp retain the existing fallback path. Corrupt images and empty ICO files return HTTP 400.

## Performance and verification

The main bottlenecks were InceptionV3 inference, full-resolution normalization before resizing, duplicate concurrent cold loads, and per-image format metadata probing. The implementation now uses the faster mid model, resizes before normalization, caches the in-flight model load, preloads at startup, detects required formats by signature, and always disposes decoded tensors. Batch classification keeps its concurrency limit of 3 to bound native memory use.

```sh
yarn test
yarn lint
yarn benchmark
# Custom benchmark: 1600×1600 WebP, 7 measured iterations
BENCHMARK_FORMAT=webp BENCHMARK_SIZE=1600 BENCHMARK_ITERATIONS=7 yarn benchmark
```

`yarn benchmark` prints JSON containing the runtime, model, workload, cold time, raw warm samples, mean/min/max, tensor count, and predictions.

## API Methods

- POST /classify
- POST /classify-many

### POST /classify

#### Example of the request

```http request
POST /classify HTTP/1.1
Content-Type: multipart/form-data
```

Image should be provided in `image` field.

#### Example of the response

```
HTTP/1.1 200 OK
Content-Type: application/json
```
```json
{
    "porn": 0.59248286485672,
    "sexy": 0.39802199602127075,
    "hentai": 0.006243097595870495,
    "neutral": 0.0031403270550072193,
    "drawing": 0.00011181648733327165
}
```

### POST /classify-many

#### Example of the request

```http request
POST /classify-many HTTP/1.1
Content-Type: multipart/form-data
```

Images should be provided in `images` field.

#### Example of the response

```
HTTP/1.1 200 OK
Content-Type: application/json
```
```json
[
    {
        "porn": 0.3996206820011139,
        "neutral": 0.388679563999176,
        "sexy": 0.19470958411693573,
        "hentai": 0.015063910745084286,
        "drawing": 0.001926235854625702
    },
    {
        "sexy": 0.8366416692733765,
        "porn": 0.13645528256893158,
        "neutral": 0.0222245492041111,
        "hentai": 0.004213324282318354,
        "drawing": 0.0004651622730307281
    },
    {
        "sexy": 0.8017168045043945,
        "porn": 0.1770564466714859,
        "neutral": 0.015829339623451233,
        "hentai": 0.005097625777125359,
        "drawing": 0.00029983260901644826
    }
]
```
