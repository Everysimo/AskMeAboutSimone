# AskMeAboutSimone

Interactive AI CV & portfolio web application built with **React 19**, **TypeScript**, **Node.js / Express**, **Three.js**, and **Google Gemini** — live at **[simonespera.eu](https://simonespera.eu)**.

Designed for tech recruiters and hiring managers to inspect verified projects, query STAR case studies through a strictly grounded AI assistant, and analyze role fit against a job description.

---

## Key Engineering Highlights

- **Grounded AI Assistant (`server/chatHandler.ts`, `server/knowledge.ts`, `server/guardrail.ts`)**: Answers questions in English or Italian strictly from structured Markdown case studies (`knowledge/`) and CV data, with deterministic guardrails against ungrounded claims.
- **Job Description Fit Analysis (`server/jdUrlExtractor.ts`)**: Extracts requirements from pasted JDs or career-page URLs to map relevant projects and verified metrics.
- **Per-Company URL Tailoring**: Supports `?company=Datadog&role=Forward+Deployed+Engineer&theme=emerald&lang=en` to adapt page title, welcome badge, suggested prompts, email subject, and response context without touching code or a database (`themes`: `violet`, `teal`, `emerald`, `amber`, `slate`).
- **3D Avatar & Media Optimization Pipeline (`scripts/optimize-media.mjs`)**: Generates progressive `Simone-lod0.glb` + Meshopt-compressed `Simone.glb`, `.webp` image sidecars, and `.mp4` `+faststart` / `.poster.webp` assets, verified by `npm test`.
- **Dual Runtime Deployment**: Runs locally via Express (`server/devServer.ts`), in containers via `Dockerfile` / `docker-compose.yml`, or serverless on **Vercel** (`api/chat.ts`).

---

## Quick Start (Local)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your [Google AI Studio](https://aistudio.google.com/) `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
3. Add your `cv.pdf` (or update the `.md` files) in `knowledge/`, and place the downloadable CV at `public/Simone_Spera_CV.pdf`.
4. Start frontend and backend together:
   ```bash
   npm run dev
   ```

## Media Optimization & Tests

When updating screenshots (`.png`/`.jpg`), videos (`.mp4`), or `public/media/Simone.glb` (video optimization requires `ffmpeg` in `PATH`):

```bash
npm run optimize:media && npm test
npm run build
```

## Deployment

- **Vercel**: Import the repo on [Vercel](https://vercel.com/new), set `GEMINI_API_KEY` (and optionally `SPONSOR_MODE` / `SPONSOR_REF_CODE` for `&ref=vip` recruiter links), and deploy.
- **Docker**:
  ```bash
  docker compose up -d --build
  # Or standalone (responds on http://localhost:3001, healthcheck at /api/health):
  docker build -t ask-me-about-simone .
  docker run -d --name simone-chat -p 3001:3001 --env-file .env ask-me-about-simone
  ```

---

<details>
<summary>Documentazione in italiano (Setup &amp; Link personalizzati)</summary>

CV interattivo in **React + Node + Google Gemini**, pensato per essere condiviso direttamente con i recruiter.

- **Personalizzazione URL**: `?company=Datadog&role=Forward+Deployed+Engineer&theme=emerald&lang=en` adatta badge, messaggio di benvenuto, domande suggerite e oggetto email.
- **Modalità Sponsor**: `SPONSOR_MODE=true` in `.env` oppure `&ref=vip` nell'URL (`SPONSOR_REF_CODE`).
- **Download CV**: sostituisci `public/Simone_Spera_CV.pdf` mantenendo lo stesso nome file.
- **Asset & Verifiche**: `npm run optimize:media && npm test` genera `.webp`, poster video e `Simone-lod0.glb` compresso con Meshopt, verificando che tutti gli asset citati esistano in `public/media/`.

</details>
