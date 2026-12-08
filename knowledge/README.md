# Knowledge Base — Come aggiornare le informazioni e i progetti

La cartella `knowledge/` è la **Single Source of Truth** caricata automaticamente dal backend (ricorsivamente, inclusa `knowledge/projects/`).

## Struttura attuale
- `01-profile-experience-education.md`: profilo, contatti, visti/logistica, esperienze lavorative, formazione, pubblicazioni, premi, skill, leadership internazionale e linee guida chatbot.
- `02-projects-case-studies.md`: case study STAR dettagliati dei progetti principali.
- `projects/fitrats.md` & `projects/groomingpro.md`: schede complete dei progetti con relativi screenshot in `public/media/projects/<slug>/`.
- `README.md` (solo questo file in root di `knowledge/`): ignorato dal backend. Eventuali `README.md` dentro `knowledge/projects/<slug>/` vengono invece caricati normalmente.

## Come aggiungere un nuovo progetto con immagini
1. Crea `knowledge/projects/<slug>.md` (puoi incollare anche un README GitHub grezzo).
2. Metti gli screenshot (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`) in `public/media/projects/<slug>/`.
3. Nel file `.md` usa `/media/projects/<slug>/<file>` oppure `./Screenshots/<file>` (anche con `<img src="...">`: il backend normalizza automaticamente path relativi, tag `<img>` e delimitatori ```` ``` ```` al caricamento).
4. Esegui `npm run optimize:media && npm test` (richiede `ffmpeg` in locale) per generare i sidecar `.webp` / `.poster.webp` e verificare che tutti gli asset citati esistano in `public/`.
