# NVIDIA Image Studio

A clean, light-themed web app for generating and editing images with **NVIDIA NIM** image models, deployable as a single **Cloudflare Pages** project.

> Frontend is fully static (in `public/`).
> Backend is a single Cloudflare **Pages Function** (`functions/api/generate.ts`) that proxies the request to NVIDIA so your `nvapi-…` key is never exposed in the browser and CORS just works.

## ✨ Features

- **7 image models**, grouped by vendor — pick the right one for the job:
  | Model | Vendor | Capability |
  |---|---|---|
  | **FLUX.2 Klein 4B** *(default)* | Black Forest Labs | Generate **+** multi-reference edit |
  | Qwen-Image 2512 | Qwen | Text-to-image |
  | Qwen-Image Edit 2511 | Qwen | Image editing |
  | FLUX.1 Kontext (dev) | Black Forest Labs | Generate + edit |
  | FLUX.1 schnell | Black Forest Labs | Fast text-to-image |
  | FLUX.1 dev | Black Forest Labs | Text-to-image |
  | Stable Diffusion 3.5 Large | Stability AI | Text-to-image |
- **Defaults to FLUX.2 Klein in Edit mode** — drop an image, write a prompt, hit *Edit image*.
- **Drag-and-drop** reference image upload (1 or up to 4 depending on the model).
- ⭐ **Saved prompts** with search.
- 🕘 **History** of the last 30 generations (with thumbnails — click to re-display).
- 🔑 **Two ways to provide the API key**: paste in the UI (stored in `localStorage`) **or** set `NVIDIA_API_KEY` in Cloudflare Pages env vars.
- ⬇ **High-quality PNG download** of every result and 📋 **copy to clipboard**.
- ☀ Classic light theme with optional auto (dark) mode.
- Fully responsive — works on phone, tablet, and desktop.
- Keyboard shortcut: **⌘/Ctrl + Enter** to run.

---

## 🚀 Deploy to Cloudflare Pages — step by step

You have two equally easy paths. **Pick one.**

### Path A — One-shot deploy from your terminal (`wrangler`)

1. **Install Node 18+** and the Cloudflare CLI:
   ```bash
   npm install -g wrangler
   ```
2. **Log in** (opens your browser once):
   ```bash
   wrangler login
   ```
3. **Clone / copy** this folder, then from inside `nvidia-image-studio/`:
   ```bash
   npm install
   ```
4. **Deploy**:
   ```bash
   npm run deploy
   ```
   Wrangler will create a project called `nvidia-image-studio` and print a URL like
   `https://nvidia-image-studio.pages.dev`.
5. **(Optional) Add a server-side key** so end users don't need to paste one:
   ```bash
   wrangler pages secret put NVIDIA_API_KEY --project-name=nvidia-image-studio
   ```
   Paste your `nvapi-…` key when prompted.
   *(If you skip this, users paste their own key into the UI's Settings panel — it's saved only in their browser.)*

Done. Open the URL.

### Path B — Connect a Git repo in the Cloudflare dashboard

1. Push this folder to **GitHub / GitLab**.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Choose the repo. Use these settings:
   - **Framework preset**: *None*
   - **Build command**: *(leave empty)*
   - **Build output directory**: `public`
   - **Root directory**: `nvidia-image-studio` (or `/` if the folder is your repo root)
4. Click **Save and Deploy**.
5. (Optional) Add the API key:
   **Settings → Environment variables → Production → Add variable**
   - Name: `NVIDIA_API_KEY`
   - Value: `nvapi-…`
   - ✅ **Encrypt** it.
   Then **Re-deploy** from the *Deployments* tab.

> Cloudflare automatically picks up the `functions/` directory and turns every file into an HTTP route. No build step needed.

---

## 🧪 Run locally

```bash
npm install
# (optional) cp .dev.vars.example .dev.vars  and fill NVIDIA_API_KEY
npm run dev
```
Open <http://localhost:8788>. Paste your key in **Settings** if you didn't put one in `.dev.vars`.

---

## 🔑 Where do I get an NVIDIA API key?

1. Go to <https://build.nvidia.com>, sign in.
2. Open any image model (e.g. [FLUX.2 Klein](https://build.nvidia.com/black-forest-labs/flux_2-klein-4b)).
3. Click **Get API Key** in the right rail.
4. Copy the `nvapi-…` string.

The free tier gives you ~25 / 1,000 trial credits depending on the model.

---

## 🧠 How it works (one paragraph)

The browser sends `POST /api/generate` to the Cloudflare Function with `{ modelId, prompt, images?, … }`.
The function looks up the model in `functions/_models.ts`, decides whether to call NVIDIA's **OpenAI-compatible** endpoint (`https://integrate.api.nvidia.com/v1/images/{generations,edits}` — used by FLUX.2 Klein & Qwen Image / Edit) or the **legacy GenAI** endpoint (`https://ai.api.nvidia.com/v1/genai/<model>` — used by FLUX.1 schnell / dev / kontext-dev and SD 3.5), forwards your key as `Authorization: Bearer …`, normalises the response, and returns:

```json
{ "model": "flux.2-klein-4b", "ms": 2310, "images": ["data:image/png;base64,…"] }
```

The frontend stores results / saved prompts / history in `localStorage`. The server never logs or persists your key or prompts.

---

## 📁 Project layout

```
nvidia-image-studio/
├── functions/
│   ├── _models.ts                ← single source of truth for the 7 models
│   └── api/
│       ├── models.ts             ← GET  /api/models  (lists models, reports key state)
│       └── generate.ts           ← POST /api/generate (one endpoint, all models)
├── public/                       ← static site (served as-is)
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── package.json
├── tsconfig.json
├── wrangler.toml
└── README.md
```

---

## 🛠 Adding a new model

Open `functions/_models.ts` and append a new entry to the `MODELS` array. Pick the right `apiShape`:

- **`openai`** if the model lives at `integrate.api.nvidia.com/v1/images/{generations,edits}` (set `upstreamModel`).
- **`genai`** if it lives at `ai.api.nvidia.com/v1/genai/<path>` (set `genaiPath`).

The UI picks it up automatically.

---

## ⚠️ Things to know

- The hosted NVIDIA endpoint is rate-limited (40 req/min on the free tier) and **not intended for production**. For real traffic, deploy a self-hosted NIM container and set `NVIDIA_BASE_URL` to it (you can wire that up in `functions/api/generate.ts`).
- Images are returned as base64. Cloudflare Pages Functions have a 100 MB response limit which is plenty for a single image.
- localStorage is per-browser — saved prompts and history don't sync across devices. If you need that, swap in **Cloudflare KV** or **D1**.
