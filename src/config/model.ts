import {readFileSync} from 'fs';
import {join} from 'path';

const DEFAULT_MODEL_SIZE = 224;

export interface ModelConfig {
  size: number;
  type?: string;
  url: string;
}

function readInputSize(metadata: any): number | undefined {
  const signatureInputs = metadata.userDefinedMetadata?.signature?.inputs;
  const firstSignatureInput = signatureInputs ? Object.values(signatureInputs)[0] as any : undefined;
  const signatureSize = Number(firstSignatureInput?.tensorShape?.dim?.[1]?.size);
  if (signatureSize > 0) return signatureSize;

  const placeholder = metadata.modelTopology?.node?.find((node: any) => node.op === 'Placeholder');
  const graphSize = Number(placeholder?.attr?.shape?.shape?.dim?.[1]?.size);
  if (graphSize > 0) return graphSize;

  const layers = metadata.modelTopology?.model_config?.config?.layers;
  const inputLayer = layers?.find((layer: any) => layer.class_name === 'InputLayer');
  const layersSize = Number(inputLayer?.config?.batch_input_shape?.[1]);
  return layersSize > 0 ? layersSize : undefined;
}

export function getModelConfig(): ModelConfig {
  const url = process.env.MODEL_URL || 'file://model/';
  const configuredSize = Number(process.env.MODEL_SIZE);
  let size = configuredSize > 0 ? configuredSize : undefined;
  let type = process.env.MODEL_TYPE;

  if (url.startsWith('file://')) {
    const modelDirectory = url.slice('file://'.length);
    const modelJsonPath = modelDirectory.endsWith('model.json')
      ? modelDirectory
      : join(modelDirectory, 'model.json');
    const metadata = JSON.parse(readFileSync(modelJsonPath, 'utf8'));

    type = type || (metadata.format === 'graph-model' ? 'graph' : 'layers');
    size = size || readInputSize(metadata);
  }

  return {size: size || DEFAULT_MODEL_SIZE, type, url};
}
