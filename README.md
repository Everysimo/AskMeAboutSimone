# AskMeAboutSimone

CV interattivo solo-chat in **React + Node + Google Gemini**, pensato per essere condiviso direttamente con i recruiter.

## Setup rapido in locale

1. Installa le dipendenze:
   ```bash
   npm install
   ```
2. Crea `.env` partendo da `.env.example` e inserisci la tua chiave di [Google AI Studio](https://aistudio.google.com/):
   ```bash
   cp .env.example .env
   ```
3. Aggiungi il tuo `cv.pdf` (o modifica i file `.md`) dentro la cartella `knowledge/`.
4. Avvia frontend e backend insieme:
   ```bash
   npm run dev
   ```

## Link personalizzati per Azienda & Modalità Sponsor

Puoi inviare a ogni recruiter o azienda un URL personalizzato senza toccare file o database:
- **Personalizzazione UI per azienda e ruolo**:
  `https://tuodominio.vercel.app/?company=Datadog&role=Forward+Deployed+Engineer&theme=emerald`
  Adatta automaticamente titolo pagina, badge `Simone Spera × Datadog`, messaggio di benvenuto, domande suggerite, oggetto dell'email precompilata "Contact now" e priorità contestuale delle risposte AI.
  Temi colore disponibili (`theme`): `violet` (default), `teal`, `emerald`, `amber`, `slate`.
- **Lingua iniziale**: aggiungi `&lang=en` o `&lang=it`.
- **Modalità Sponsor ("È bravo, dovresti assumerlo", nascosta)**:
  - **Globale**: imposta `SPONSOR_MODE=true` nelle variabili d'ambiente (`.env` o Vercel).
  - **Per singolo link**: aggiungi `&ref=vip` (puoi cambiare `vip` modificando `SPONSOR_REF_CODE` in `.env`).

## Aggiornare il PDF del pulsante "Download CV"

Il pulsante **Download CV** nel footer scarica `public/Simone_Spera_CV.pdf`: sostituisci quel file con il tuo PDF aggiornato mantenendo lo stesso nome `Simone_Spera_CV.pdf`.

## Aggiornare Immagini, Video o Modello 3D

Quando aggiungi o sostituisci screenshot (`.png`/`.jpg`), video (`.mp4`) o il modello 3D (`public/media/Simone.glb`), esegui in locale prima del commit/deploy:

```bash
npm run optimize:media && npm test
```

- **Immagini**: genera i sidecar `.webp` accanto agli originali (serviti via `<picture>` ai browser mantenendo compatibili i path in `knowledge/*.md`).
- **Video `.mp4`**: richiede `ffmpeg` nel `PATH`; rimuove l'audio, applica `+faststart` e genera i poster `.poster.webp`.
- **Modello 3D**: genera `public/media/Simone-lod0.glb` (anteprima rapida caricata per prima) e comprime `Simone.glb` con Meshopt.
- `npm test` verifica che tutti gli asset e i relativi sidecar/poster esistano in `public/media/`.

## Deploy gratuito su Vercel (1 click)

1. Carica il repository su GitHub (con i tuoi file in `knowledge/`).
2. Importa il repository su [Vercel](https://vercel.com/new).
3. Aggiungi `GEMINI_API_KEY` (e opzionalmente `SPONSOR_MODE` / `SPONSOR_REF_CODE`) nelle **Environment Variables** del progetto e clicca **Deploy**.

## Deploy con Docker

Con Docker Compose (legge `.env` e monta `knowledge/`):
```bash
docker compose up -d --build
```
Oppure build/run singolo (es. per VPS, Railway, Render o Fly.io):
```bash
docker build -t ask-me-about-simone .
docker run -d --name simone-chat -p 3001:3001 --env-file .env ask-me-about-simone
```
L'app risponde su `http://localhost:3001` (healthcheck su `/api/health`).
