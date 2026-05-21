// Central model registry. Keep both UI labels and routing info in one place.
// Two NVIDIA API shapes are in play:
//
//  A) OpenAI-compatible    https://integrate.api.nvidia.com/v1/images/{generations,edits}
//     Body : { model, prompt, image?, n, response_format: "b64_json", ... }
//     Resp : { data: [{ b64_json }] }
//
//  B) Legacy GenAI         https://ai.api.nvidia.com/v1/genai/<model>
//     Body : { prompt, image?, width, height, seed, steps, mode? }
//     Resp : { artifacts: [{ base64 }] }  (or sometimes { image: "..." })
//
// `mode` of a model describes what it can do for the UI:
//   "generate"      → text-to-image only
//   "edit"          → image+text-to-image only
//   "both"          → supports both endpoints

export type ApiShape = "openai" | "genai";
export type Mode = "generate" | "edit" | "both";

export interface ModelDef {
  id: string;            // value used by the UI and sent back to the function
  label: string;         // human label
  vendor: string;        // vendor name for badge
  description: string;   // 1-liner shown in the picker
  apiShape: ApiShape;
  modes: Mode;
  // For OpenAI-shape, the upstream `model` field:
  upstreamModel?: string;
  // For GenAI-shape, the upstream URL path tail (after /v1/genai/):
  genaiPath?: string;
  // For GenAI-shape, the URL path tail to use specifically for editing
  // (some models use a different sub-path for the edit endpoint).
  // If omitted, `genaiPath` is reused.
  genaiEditPath?: string;
  // Default and supported steps. Distilled models like schnell/klein run ~4.
  defaultSteps: number;
  maxSteps: number;
  // Whether reference images go in payload.image (single string) or
  // payload.image (array of strings) for OpenAI shape.
  multiRef?: boolean;
  // Extra body fields to merge in (e.g. SD3.5 needs `mode: "base"`).
  extraBody?: Record<string, unknown>;
  // Accent color (hex) used in the UI badge.
  accent: string;
}

export const MODELS: ModelDef[] = [
  {
    id: "flux.2-klein-4b",
    label: "FLUX.2 Klein 4B",
    vendor: "Black Forest Labs",
    description: "Fastest BFL model. Distilled. Generation + multi-reference editing.",
    apiShape: "openai",
    modes: "both",
    upstreamModel: "black-forest-labs/flux.2-klein-4b",
    defaultSteps: 4,
    maxSteps: 20,
    multiRef: true,
    accent: "#0ea5e9",
  },
  {
    id: "qwen-image-2512",
    label: "Qwen-Image 2512",
    vendor: "Qwen",
    description: "Text-to-image foundation model with advanced multilingual text rendering.",
    apiShape: "openai",
    modes: "generate",
    upstreamModel: "qwen/qwen-image-2512",
    defaultSteps: 30,
    maxSteps: 50,
    accent: "#7c3aed",
  },
  {
    id: "qwen-image-edit-2511",
    label: "Qwen-Image Edit 2511",
    vendor: "Qwen",
    description: "Image-editing companion to Qwen-Image. Strong subject consistency.",
    apiShape: "openai",
    modes: "edit",
    upstreamModel: "qwen/qwen-image-edit-2511",
    defaultSteps: 30,
    maxSteps: 50,
    multiRef: false,
    accent: "#a855f7",
  },
  {
    id: "flux.1-kontext-dev",
    label: "FLUX.1 Kontext (dev)",
    vendor: "Black Forest Labs",
    description: "In-context image generation + editing. Great prompt adherence.",
    apiShape: "genai",
    modes: "both",
    genaiPath: "black-forest-labs/flux.1-kontext-dev",
    defaultSteps: 28,
    maxSteps: 40,
    accent: "#22c55e",
  },
  {
    id: "flux.1-schnell",
    label: "FLUX.1 schnell",
    vendor: "Black Forest Labs",
    description: "Distilled 12B model. 1–4 steps for very fast generations.",
    apiShape: "genai",
    modes: "generate",
    genaiPath: "black-forest-labs/flux.1-schnell",
    defaultSteps: 4,
    maxSteps: 8,
    accent: "#0284c7",
  },
  {
    id: "flux.1-dev",
    label: "FLUX.1 dev",
    vendor: "Black Forest Labs",
    description: "Full-quality FLUX.1 development model.",
    apiShape: "genai",
    modes: "generate",
    genaiPath: "black-forest-labs/flux.1-dev",
    defaultSteps: 28,
    maxSteps: 50,
    accent: "#1d4ed8",
  },
  {
    id: "stable-diffusion-3.5-large",
    label: "Stable Diffusion 3.5 Large",
    vendor: "Stability AI",
    description: "Popular open text-to-image model from Stability AI.",
    apiShape: "genai",
    modes: "generate",
    genaiPath: "stabilityai/stable-diffusion-3.5-large",
    defaultSteps: 30,
    maxSteps: 50,
    extraBody: { mode: "base" },
    accent: "#f59e0b",
  },
];

export function findModel(id: string): ModelDef | undefined {
  return MODELS.find((m) => m.id === id);
}
