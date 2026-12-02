# Contenuti da completare e guida all'aggiornamento

Questo documento raccoglie tutto ciò che manca ancora nella knowledge base e nel sito, e spiega come aggiungere nuovi progetti o dettagli senza rompere nulla.

> **Regola d'oro:** ogni informazione o progetto che aggiungi al sito (`src/content/`) va aggiunto anche dentro `knowledge/`, così il chatbot resta sincronizzato con le pagine.

---

## 1. Cosa manca da inserire (checklist)

- **FitRats**
  - Periodo (mese/anno di inizio e fine o stato attuale)
  - Link pubblico (sito web, store o repository se pubblico)
  - Eventuale descrizione più dettagliata di metriche o utenti
- **GroomingPro**
  - Periodo
  - Link pubblico o repository (se disponibile)
  - Eventuali metriche o clienti attivi
- **Hapgree**
  - Link pubblico al sito/app (se disponibile)
- **Botanic AR**
  - Ruolo specifico nel progetto (attualmente nella knowledge base non è esplicitato un titolo ruolo)
- **MioCFO**
  - Stack tecnologico esatto (attualmente sono elencate le capacità funzionali: banking feeds, invoice ingestion, cash-flow forecasting)
- **Pallavolo (Fuori dal lavoro)**
  - Nome squadra/società, categoria del campionato e anni di attività (attualmente è indicato solo il ruolo di centrale e la partecipazione ai campionati)
  - Altri eventuali hobby o interessi personali (viaggi, progetti paralleli, volontariato extra)
- **Logistica candidatura** (attualmente segnati come non specificati nella knowledge base)
  - Periodo di preavviso (*notice period*)
  - Prima data di disponibilità
  - Aspettativa salariale (se vuoi condividerla)
- **Foto profilo (opzionale)**
  - Se vuoi mostrarla nella pagina Profilo, puoi aggiungerla in `public/media/` e inserirla in `src/pages/ProfilePage.tsx`.

---

## 2. Come aggiungere o aggiornare un progetto

1. Apri [`src/content/projects.ts`](src/content/projects.ts) e copia uno degli oggetti dentro `PROJECTS` in cima all'array (ordine: dal più recente al più vecchio).
2. Compila:
   - `id`: slug univoco (es. `'nuovo-progetto'`)
   - `title`: nome del progetto
   - `period`: es. `'2026'` o `'2025 – 2026'` (lascia `''` per nasconderlo)
   - `tech`: array di tecnologie
   - `links`: array `{ label, url }` (lascia `[]` se privato)
   - `copy.it` e `copy.en`: `summary` (1 frase), `role` (opzionale) e `did` (2–5 punti concreti)
3. *(Opzionale)* Screenshot:
   - Salva le immagini in `public/media/projects/<id>/`
   - Aggiungile in `images` con `src: '/media/projects/<id>/<file>.png'` e `alt` in `it` ed `en`.
4. **Allinea il chatbot**: aggiungi o aggiorna la scheda in `knowledge/projects/<id>.md` oppure in `knowledge/02-projects-case-studies.md`.
5. Verifica tutto prima di pubblicare:
   - `npm test` (controlla che tutte le immagini citate in `knowledge/` esistano davvero in `public/`)
   - `npm run build` (controlla TypeScript e bundle Vite).

---

## 3. Come aggiornare il profilo e gli hobby

1. Modifica [`src/content/profile.ts`](src/content/profile.ts) nelle sezioni `PROFILE.it` e `PROFILE.en` (`experience`, `education`, `publications`, `awards`, `skills`, `languages`, `logistics`, `beyondWork`).
2. Riporta le stesse modifiche in [`knowledge/01-profile-experience-education.md`](knowledge/01-profile-experience-education.md) affinché l'assistente AI risponda in modo coerente.
3. Esegui `npm run build` e `npm test`.
