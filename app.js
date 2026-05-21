// POST /api/generate
//
// One endpoint that handles both text-to-image and edit (text + reference image)
// for the 7 NVIDIA NIM image models defined in functions/_models.ts.
//
// The function:
//   1. Reads the JSON body from the browser.
//   2. Looks up the model definition.
//   3. Builds the correct upstream request (OpenAI-shape OR legacy GenAI-shape).
//   4. Forwards it to NVIDIA with the user's Bearer token.
//   5. Normalises the response to { images: ["data:image/png;base64,..."], model, ms }.
//
// The API key resolution order is:
//   - request header  x-nvidia-api-key   (user pasted one in the UI)
//   - Pages env var   NVIDIA_API_KEY     (set in the Cloudflare dashboard)
//
// IMPORTANT: We always set response_format = "b64_json" for OpenAI-shape models
// and decode `artifacts[].base64` for GenAI-shape models so the front-end has a
// single, predictable contract.

import { findModel, ModelDef } from "../_models";

export interface Env {
  NVIDIA_API_KEY?: string;
}

interface InboundBody {
  modelId: string;
  prompt: string;
  // data:image/...;base64,... — one or many depending on the model
  images?: string[];
  width?: number;
  height?: number;
  steps?: number;
  seed?: number;
  n?: number;
}

const OPENAI_BASE = "https://integrate.api.nvidia.com";
const GENAI_BASE = "https://ai.api.nvidia.com";

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: InboundBody;
  try {
    body = (await request.json()) as InboundBody;
  } catch {
    return json({ error: "Invalid JSON body." }, 400);
  }

  const { modelId, prompt } = body;
  if (!modelId) return json({ error: "modelId is required." }, 400);
  if (!prompt || typeof prompt !== "string") return json({ error: "prompt is required." }, 400);

  const model = findModel(modelId);
  if (!model) return json({ error: `Unknown model: ${modelId}` }, 400);

  const headerKey = request.headers.get("x-nvidia-api-key")?.trim();
  const key = (headerKey && headerKey.length > 0) ? headerKey : (env.NVIDIA_API_KEY || "");
  if (!key) return json({ error: "Missing API key. Add one in Settings or set NVIDIA_API_KEY in the Pages env." }, 401);

  const hasRefs = Array.isArray(body.images) && body.images.length > 0;
  if (hasRefs) {
    if (model.modes === "generate") {
      return json({ error: `${model.label} does not support image editing.` }, 400);
    }
    for (const dataUrl of body.images!) {
      if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
        return json({ error: "Every image must be a data:image/... base64 URL." }, 400);
      }
    }
    if (!model.multiRef && body.images!.length > 1) {
      return json({ error: `${model.label} only supports a single reference image.` }, 400);
    }
  } else if (model.modes === "edit") {
    return json({ error: `${model.label} requires at least one reference image.` }, 400);
  }

  const started = Date.now();
  try {
    const result = model.apiShape === "openai"
      ? await callOpenAI(model, body, key, hasRefs)
      : await callGenAI(model, body, key, hasRefs);

    return json({
      model: model.id,
      ms: Date.now() - started,
      images: result, // array of data: URLs
    });
  } catch (err: any) {
    console.error("upstream error", err?.message || err);
    const status = typeof err?.status === "number" ? err.status : 502;
    return json({ error: err?.message || "Upstream request failed", upstream: err?.upstream }, status);
  }
};

// -------- OpenAI-compatible (FLUX.2 klein, Qwen image / edit) -----------------
async function callOpenAI(model: ModelDef, body: InboundBody, key: string, hasRefs: boolean): Promise<string[]> {
  const url = `${OPENAI_BASE}/v1/images/${hasRefs ? "edits" : "generations"}`;
  const payload: Record<string, unknown> = {
    model: model.upstreamModel,
    prompt: body.prompt.slice(0, 2000),
    n: clampInt(body.n, 1, 4, 1),
    response_format: "b64_json",
  };
  if (body.width)  payload.width  = clampInt(body.width,  256, 2048, 1024);
  if (body.height) payload.height = clampInt(body.height, 256, 2048, 1024);
  if (Number.isFinite(body.seed)) payload.seed = Math.trunc(body.seed!);
  const steps = clampInt(body.steps, 1, model.maxSteps, model.defaultSteps);
  payload.steps = steps;

  if (hasRefs) {
    payload.image = model.multiRef ? body.images : body.images![0];
  }
  if (model.extraBody) Object.assign(payload, model.extraBody);

  const r = await fetch(url, {
    method: "POST",
    headers: {
      "authorization": `Bearer ${key}`,
      "accept": "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const text = await r.text();
  if (!r.ok) throw upstreamError(r.status, text);

  const data = safeJson(text);
  const out: string[] = [];
  if (Array.isArray(data?.data)) {
    for (const d of data.data) if (d?.b64_json) out.push(toDataUrl(d.b64_json));
  } else if (data?.data?.b64_json) {
    out.push(toDataUrl(data.data.b64_json));
  } else if (Array.isArray(data?.artifacts)) {
    for (const a of data.artifacts) if (a?.base64) out.push(toDataUrl(a.base64));
  }
  if (out.length === 0) throw new Error("Model returned no image data.");
  return out;
}

// -------- Legacy GenAI (FLUX.1 schnell / dev / kontext-dev, SD 3.5) -----------
async function callGenAI(model: ModelDef, body: InboundBody, key: string, hasRefs: boolean): Promise<string[]> {
  const path = (hasRefs && model.genaiEditPath) ? model.genaiEditPath : model.genaiPath!;
  const url = `${GENAI_BASE}/v1/genai/${path}`;

  const payload: Record<string, unknown> = {
    prompt: body.prompt.slice(0, 2000),
    width: clampInt(body.width,  256, 2048, 1024),
    height: clampInt(body.height, 256, 2048, 1024),
    seed: Number.isFinite(body.seed) ? Math.trunc(body.seed!) : 0,
    steps: clampInt(body.steps, 1, model.maxSteps, model.defaultSteps),
  };
  if (hasRefs) payload.image = body.images![0];
  if (model.extraBody) Object.assign(payload, model.extraBody);

  const r = await fetch(url, {
    method: "POST",
    headers: {
      "authorization": `Bearer ${key}`,
      "accept": "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const text = await r.text();
  if (!r.ok) throw upstreamError(r.status, text);

  const data = safeJson(text);
  const out: string[] = [];

  // Common shapes for legacy GenAI endpoints:
  if (Array.isArray(data?.artifacts)) {
    for (const a of data.artifacts) if (a?.base64) out.push(toDataUrl(a.base64));
  } else if (data?.artifacts?.base64) {
    out.push(toDataUrl(data.artifacts.base64));
  } else if (data?.image) {
    out.push(toDataUrl(String(data.image)));
  } else if (Array.isArray(data?.images)) {
    for (const i of data.images) if (typeof i === "string") out.push(toDataUrl(i));
  } else if (Array.isArray(data?.data)) {
    for (const d of data.data) if (d?.b64_json) out.push(toDataUrl(d.b64_json));
  }
  if (out.length === 0) throw new Error("Model returned no image data.");
  return out;
}

// ----- utils -----
function json(obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
function clampInt(v: unknown, lo: number, hi: number, fallback: number) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(lo, Math.min(hi, Math.trunc(n)));
}
function toDataUrl(b64: string) {
  if (b64.startsWith("data:")) return b64;
  // NVIDIA may return JPEG or PNG; sniff a few magic bytes from base64.
  const head = b64.slice(0, 12);
  const mime = head.startsWith("/9j/") ? "image/jpeg" : "image/png";
  return `data:${mime};base64,${b64}`;
}
function safeJson(text: string): any {
  try { return JSON.parse(text); } catch { return null; }
}
function upstreamError(status: number, text: string) {
  let msg = `Upstream ${status}`;
  const parsed = safeJson(text);
  const detail = parsed?.detail || parsed?.error || parsed?.message;
  if (typeof detail === "string") msg = `Upstream ${status}: ${detail}`;
  else if (detail) msg = `Upstream ${status}: ${JSON.stringify(detail)}`;
  const e: any = new Error(msg);
  e.status = status === 401 || status === 403 ? status : 502;
  e.upstream = parsed ?? text;
  return e;
}
