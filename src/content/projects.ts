import type { Locale } from '../i18n';

/**
 * COME AGGIUNGERE O MODIFICARE UN PROGETTO:
 * 1. Copia uno degli oggetti dentro `PROJECTS` qui sotto e incollalo in cima (ordine: dal più recente).
 * 2. Imposta un `id` univoco (es. 'mio-progetto').
 * 3. Compila `title`, `period` (lascia '' se non vuoi mostrarlo), `tech`, `links` e `copy` (it / en).
 * 4. Se hai screenshot o video, salvali in `public/media/projects/<id>/` e aggiungili in `images`
 *    (percorso `/media/projects/<id>/<nome-file.png>`) o in `videos` (link YouTube, Vimeo, Loom o `.mp4`).
 *    Anche i link video inseriti in `links` compaiono automaticamente nel carosello del progetto.
 * 5. IMPORTANTE: aggiungi o aggiorna anche la scheda in `knowledge/projects/<id>.md`
 *    (o `knowledge/02-projects-case-studies.md`) così anche il chatbot conosce i nuovi dettagli.
 *    Poi esegui `npm test` per verificare che tutti i percorsi immagine esistano in `public/`.
 */

export interface Project {
  id: string;
  title: string;
  period: string;
  tech: string[];
  links: { label: string; url: string }[];
  images?: { src: string; alt: Record<Locale, string> }[];
  videos?: { url: string; label?: Record<Locale, string> }[];
  copy: Record<
    Locale,
    {
      summary: string;
      role?: string;
      did: string[];
    }
  >;
}

export const PROJECTS: Project[] = [
  {
    id: 'mateditpro',
    title: 'MatEditPro',
    period: '2025',
    tech: ['Three.js', 'WebGL Shaders', 'React', 'TypeScript', 'Accessible UX', 'Texture Layering'],
    links: [],
    videos: [
      {
        url: '/media/projects/MatEditPro/MatEditPro.mp4',
        label: {
          it: 'Demo video MatEditPro (Editor 3D WebGL)',
          en: 'MatEditPro Demo Video (WebGL 3D Editor)',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Strumento browser-based di personalizzazione materiali e superfici 3D per il settore arredo, realizzato con Three.js e shader WebGL.',
        role: 'Lead Architect & Full-Stack Developer',
        did: [
          'Progettato per un’azienda di arredamento affinché gli interior designer potessero personalizzare nel browser superfici cucina scansionate senza software 3D complessi.',
          'Implementato con Three.js e shader WebGL custom per selezionare superfici, stratificare texture, regolare riflettività ed esportare asset pronti per il catalogo.',
          'Consegnato come contratto enterprise (€9.000) presso Commigo SRL con UX accessibile e rendering fluido nel browser.',
        ],
      },
      en: {
        summary:
          'Browser-based 3D material and surface customization tool built with Three.js and WebGL shaders for interior designers.',
        role: 'Lead Architect & Full-Stack Developer',
        did: [
          'Built for a furniture company so interior designers could customize scanned kitchen surfaces in the browser without complex 3D software.',
          'Using Three.js and WebGL shaders, users select surfaces, layer textures, adjust reflectivity, and export catalog-ready assets.',
          'Delivered as a €9,000 commercial contract at Commigo SRL with accessible UX and real-time browser rendering.',
        ],
      },
    },
  },
  {
    id: '3d-hotel-scan',
    title: '3D Hotel Scan',
    period: '2025',
    tech: ['Gaussian Splatting', 'WebGL Viewer', 'AI Masking', 'Photogrammetry', 'Metashape'],
    links: [],
    videos: [
      {
        url: '/media/projects/3d_Hotel_Gaussian_Scanning/3D_Hotel_Scanning.mp4',
        label: {
          it: 'Demo video 3D Hotel Scan (Gaussian Splatting 60 FPS)',
          en: '3D Hotel Scan Demo Video (60 FPS Gaussian Splatting)',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Fotogrammetria e 3D Gaussian Splatting WebGL a 60 FPS: pipeline in 5 step per digitalizzare spazi hotel esplorabili da browser.',
        role: '3D Graphics & Computer Vision Engineer',
        did: [
          'Digitalizzati ambienti alberghieri per l’esplorazione nel browser tramite acquisizioni 360°, fotogrammetria Metashape e 3D Gaussian Splatting.',
          'Rimossi gli artefatti di persone in movimento con AI masking automatizzato.',
          'Compressi i payload 3D per garantire rendering fluido a 60 FPS su laptop standard.',
        ],
      },
      en: {
        summary:
          'Photogrammetry & 60 FPS WebGL Gaussian Splatting: 5-step pipeline digitizing hotel spaces for browser exploration.',
        role: '3D Graphics & Computer Vision Engineer',
        did: [
          'Digitized hotel spaces for browser exploration using 360° captures, Metashape photogrammetry, and 3D Gaussian Splatting.',
          'Removed moving-people artifacts with AI masking across the reconstruction pipeline.',
          'Compressed 3D payloads for smooth 60 FPS WebGL rendering on standard laptops.',
        ],
      },
    },
  },
  {
    id: 'job-finder',
    title: 'Job Finder AI',
    period: '2026',
    tech: ['TypeScript', 'Node.js', 'React', 'SQLite', 'Docker', 'Puppeteer', 'Ollama', 'Gemini API'],
    links: [{ label: 'GitHub', url: 'https://github.com/Everysimo/job_finder' }],
    copy: {
      it: {
        summary:
          'Piattaforma full-stack per automatizzare ricerca lavoro, tailoring del CV senza allucinazioni, compilazione ATS e tracciamento email.',
        role: 'Creator & Full-Stack AI Engineer',
        did: [
          'Costruita una knowledge base strutturata (JSON/Markdown) con fact-checker deterministico per generare CV e cover letter basati solo su fatti verificati.',
          'Integrati oltre 170 ATS europei (Greenhouse, Lever, Ashby, Recruitee, Personio, Workable, Teamtailor, SmartRecruiters) in una pipeline di ingestion e scoring.',
          'Progettata orchestrazione LLM ibrida tra modelli locali (Ollama, llama.cpp) e cloud (Gemini) con caching SQLite e controllo privacy.',
          'Sviluppato un motore di autofill Puppeteer cross-iframe con pausa automatica prima dell’invio per CAPTCHA, login o revisione umana, più sync Gmail IMAP/OAuth (100+ candidature, 10 colloqui in 2 mesi).',
        ],
      },
      en: {
        summary:
          'Full-stack automation platform for European job discovery, grounded CV tailoring, live ATS autofill, and recruiter email tracking.',
        role: 'Creator & Full-Stack AI Engineer',
        did: [
          'Built a structured JSON/Markdown knowledge base paired with a deterministic fact-checker blocking unverified claims in generated CVs and cover letters.',
          'Integrated 170+ European ATS APIs (Greenhouse, Lever, Ashby, Recruitee, Personio, Workable, Teamtailor, SmartRecruiters) into a scheduled scoring pipeline.',
          'Architected hybrid LLM routing across local models (Ollama, llama.cpp) and Gemini with SQLite caching, quota tracking, and a privacy toggle.',
          'Engineered a Puppeteer cross-iframe autofill engine pausing safely before submission plus Gmail IMAP/OAuth status sync across 20+ ATS domains (100+ applications, 10 interviews in 2 months).',
        ],
      },
    },
  },
  {
    id: 'miocfo',
    title: 'MioCFO',
    period: '2026',
    tech: ['React 18', 'TypeScript', 'Jotai', 'NestJS 11', 'Fastify', 'PostgreSQL', 'Prisma 7', 'Google Gemini', 'LangGraph', 'Langfuse'],
    links: [{ label: 'Sito web', url: 'https://www.miocfo.com/' }],
    videos: [
      {
        url: '/media/projects/miocfo/mioCFO.mp4',
        label: {
          it: 'Demo video MioCFO',
          en: 'MioCFO Demo Video',
        },
      },
    ],
    images: [
      {
        src: '/media/projects/miocfo/LandingPage.png',
        alt: {
          it: 'Landing page pubblica di MioCFO ("Il tuo CFO Virtuale") con anteprima dashboard',
          en: 'MioCFO public landing page ("Your Virtual CFO") with dashboard preview',
        },
      },
      {
        src: '/media/projects/miocfo/Bank_accounts.png',
        alt: {
          it: 'Panoramica conti correnti, liquidità totale e importazione estratti conto PDF via AI',
          en: 'Overview of bank accounts, total liquidity, and AI PDF bank statement import',
        },
      },
      {
        src: '/media/projects/miocfo/Transactions.png',
        alt: {
          it: 'Registro transazioni consolidato multi-conto con categorizzazione automatica',
          en: 'Consolidated multi-account transaction ledger with automatic categorization',
        },
      },
      {
        src: '/media/projects/miocfo/Invoices.png',
        alt: {
          it: 'Caricamento fatture XML FatturaPA, PDF e immagini con categorizzazione AI',
          en: 'FatturaPA XML, PDF, and image invoice upload with AI accounting categorization',
        },
      },
      {
        src: '/media/projects/miocfo/Invoices_Statistics.png',
        alt: {
          it: 'Statistiche mensili fatturato vs costi e calcolo IVA a credito/debito',
          en: 'Monthly revenue vs. cost charts and credit/debit VAT breakdown',
        },
      },
      {
        src: '/media/projects/miocfo/Invoices_payments_Deadlines.png',
        alt: {
          it: 'Scadenzario entrate/uscite, avvisi urgenti e proiezione cash runway',
          en: 'Inflow/outflow deadlines calendar, urgent alerts, and cash runway projection',
        },
      },
      {
        src: '/media/projects/miocfo/Economic_account.png',
        alt: {
          it: 'Conto economico (P&L) con ricavi, costi di produzione, margini operativi e personale',
          en: 'Income statement (P&L) with revenues, production costs, operating margins, and labor costs',
        },
      },
      {
        src: '/media/projects/miocfo/Forecasting.png',
        alt: {
          it: 'Previsioni finanziarie pianificato vs consuntivo per ricavi, costi e cashflow',
          en: 'Planned vs. actual forecasting charts for revenues, costs, and cashflow',
        },
      },
      {
        src: '/media/projects/miocfo/KPI.png',
        alt: {
          it: 'KPI finanziari in tempo reale (Ricavi, Margine, EBITDA, Cash Flow, DSO, DPO)',
          en: 'Real-time financial KPIs (Revenues, First Margin, EBITDA, Cash Flow, DSO, DPO)',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Piattaforma B2B zero-to-one di intelligenza finanziaria per PMI e commercialisti con parsing AI (95% accuratezza) su oltre 1.000 documenti.',
        role: 'Co-Creator & Lead Developer',
        did: [
          'Le PMI gestivano la cassa su fogli di calcolo frammentati; ho progettato l’architettura contract-first (React 18, Jotai, NestJS 11, Fastify, Prisma 7, PostgreSQL) con code asincrone, recovery su DB e advisory lock su PostgreSQL per parsare oltre 1.000 documenti finanziari.',
          'Gli estratti conto PDF complessi mettevano in crisi le estrazioni LLM standard: ho costruito una pipeline multi-agente LangGraph + Gemini con riconciliazione deterministica Zod e tracing Langfuse, raggiungendo il 95% di accuratezza e affiancando una UX di rapid-review per le correzioni manuali.',
          'Confrontandomi settimanalmente con 20 PMI in beta alla ricerca di visibilità su P&L, cash runway e KPI (DSO/DPO/EBITDA), ho tradotto i feedback in iterazioni immediate.',
        ],
      },
      en: {
        summary:
          'Zero-to-one B2B financial intelligence platform for SMEs and accountants with 95% AI categorization accuracy across 1,000+ documents.',
        role: 'Co-Creator & Lead Developer',
        did: [
          'SMEs were managing cash flow on fragmented spreadsheets, so I engineered a contract-first platform (React 18, Jotai, NestJS 11, Fastify, Prisma 7, PostgreSQL) with async background queues, DB-backed task recovery, and PostgreSQL advisory locks to parse 1,000+ financial documents.',
          'Noisy PDF statements often broke naive LLM extraction; I built a multi-agent LangGraph + Gemini pipeline with Zod deterministic reconciliation and Langfuse evals, hitting 95% accuracy while adding a rapid-review UX fallback.',
          'Working weekly with 20 active SME beta users needing real-time P&L, cash runway, and DSO/DPO/EBITDA visibility, I shipped immediate product iterations from their feedback.',
        ],
      },
    },
  },
  {
    id: 'fitrats',
    title: 'FitRats',
    period: '01/2026 – 05/2026',
    tech: ['Flutter', 'Dart', 'Riverpod 3', 'go_router', 'OpenAPI', 'WebAssembly', 'Node.js', 'PostgreSQL', 'Docker'],
    links: [], // TODO contenuti: aggiungere link pubblico o repository se disponibile
    videos: [
      {
        url: '/media/projects/fitrats/FitRatsDemo.mp4',
        label: {
          it: 'Demo video FitRats',
          en: 'FitRats Demo Video',
        },
      },
    ],
    images: [
      {
        src: '/media/projects/fitrats/LandingPage.png',
        alt: {
          it: 'Landing page pubblica di FitRats con accesso beta e presentazione coaching',
          en: 'FitRats public landing page highlighting coaching tools and beta access',
        },
      },
      {
        src: '/media/projects/fitrats/Home_Calendar.png',
        alt: {
          it: 'Dashboard coach con KPI clienti, calendario mensile e notifiche',
          en: 'Coach dashboard with client KPIs, monthly calendar, and renewal alerts',
        },
      },
      {
        src: '/media/projects/fitrats/Training_sheet_Creator.png',
        alt: {
          it: 'Editor schede multi-settimana con 7 metodologie di allenamento',
          en: 'Multi-week workout plan creator supporting 7 training block methodologies',
        },
      },
      {
        src: '/media/projects/fitrats/Training_sheet_Statistics.png',
        alt: {
          it: 'Analisi in tempo reale del volume muscolare pesato per giorno e settimana',
          en: 'Real-time weighted muscle-volume analytics per day and week',
        },
      },
      {
        src: '/media/projects/fitrats/Scheda_Mobile_Cliente.png',
        alt: {
          it: 'Vista mobile cliente per esecuzione allenamento e registrazione serie',
          en: 'Client mobile workout view for logging sets, weight, and reps',
        },
      },
      {
        src: '/media/projects/fitrats/Invite_Clients.png',
        alt: {
          it: 'Modale invito clienti con link personalizzato del coach',
          en: 'Coach invite client modal with personalized onboarding link',
        },
      },
      {
        src: '/media/projects/fitrats/Clients_QR.png',
        alt: {
          it: 'QR code e magic link per accesso rapido cliente da mobile',
          en: 'Client QR code and magic login link for instant mobile access',
        },
      },
      {
        src: '/media/projects/fitrats/Notification.png',
        alt: {
          it: 'Centro notifiche per schede in scadenza e revisioni clienti',
          en: 'Notification center highlighting expiring workout plans and client reviews',
        },
      },
      {
        src: '/media/projects/fitrats/Clients_List.png',
        alt: {
          it: 'Elenco clienti paginato con filtri stato e assegnazione rapida schede',
          en: 'Paginated client directory with status filters and quick plan assignment',
        },
      },
      {
        src: '/media/projects/fitrats/Exercises_list.png',
        alt: {
          it: 'Libreria esercizi filtrabile per gruppo muscolare e pattern di forza',
          en: 'Filterable exercise library by muscle group and strength pattern',
        },
      },
      {
        src: '/media/projects/fitrats/Templates.png',
        alt: {
          it: 'Template riutilizzabili di progressioni ed esercizi',
          en: 'Reusable multi-week progression and exercise pool templates',
        },
      },
      {
        src: '/media/projects/fitrats/Training_sheets_list.png',
        alt: {
          it: 'Archivio schede salvate con duplicazione, blocco e assegnazione',
          en: 'Saved workout plans archive with duplication, locking, and assignment',
        },
      },
      {
        src: '/media/projects/fitrats/Info_Esercizio_Mobile_Cliente.png',
        alt: {
          it: 'Modale mobile con media e istruzioni dettagliate dell’esercizio',
          en: 'Client mobile exercise info modal with media preview and instructions',
        },
      },
      {
        src: '/media/projects/fitrats/Storico_Mobile_Cliente.png',
        alt: {
          it: 'Storico allenamenti e calendario check-in su vista mobile cliente',
          en: 'Client mobile workout and check-in history calendar',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Piattaforma SaaS B2B zero-to-one (Flutter WebAssembly & Mobile + Node.js/PostgreSQL/Docker) validata con 10 personal trainer.',
        role: 'Co-Creator & Lead Developer',
        did: [
          'I personal trainer gestivano schede e progressi su strumenti scollegati: ho progettato l’architettura Feature-First Evolved MVVM in Flutter (WebAssembly & Mobile) con Riverpod 3, GoRouter RBAC e OpenAPI collegata a un backend Node.js e PostgreSQL in Docker.',
          'Ho realizzato il builder multi-settimana con 7 metodologie (Normal, Super Set, Circuit, Back Off, Drop Set, AMRAP, EMOM), progressioni e analisi del volume muscolare pesato.',
          'L’onboarding e la gestione clienti erano lenti; introducendo QR/magic-link, bozze offline ed export PDF e iterando con 10 personal trainer in test diretti, ho portato il flusso dal concept alla produzione.',
        ],
      },
      en: {
        summary:
          'Zero-to-one B2B SaaS platform (Flutter WebAssembly & Mobile + Node.js/PostgreSQL/Docker) validated with 10 personal trainers.',
        role: 'Co-Creator & Lead Developer',
        did: [
          'Personal trainers were juggling disconnected tools, so I built a Feature-First Evolved MVVM architecture in Flutter (WebAssembly & Mobile) with Riverpod 3, GoRouter RBAC, and OpenAPI on a Dockerized Node.js and PostgreSQL backend.',
          'Implemented the multi-week workout creator supporting 7 block types (Normal, Super Set, Circuit, Back Off, Drop Set, AMRAP, EMOM), progressions, and weighted muscle-volume analytics.',
          'Client onboarding and authoring had high friction; by shipping QR/magic-link access, offline drafts, and customizable PDF export through hands-on testing with 10 personal trainers, I streamlined the workflow from concept to production.',
        ],
      },
    },
  },
  {
    id: 'groomingpro',
    title: 'GroomingPro',
    period: '2025 – 2026',
    tech: ['React', 'TypeScript', 'Zustand', 'FullCalendar', 'Flask', 'PostgreSQL', 'Socket.IO', 'WhatsApp API', 'Telegram', 'Docker'],
    links: [{ label: 'GitHub', url: 'https://github.com/Everysimo/GroomingPro' }],
    videos: [
      {
        url: '/media/projects/groomingpro/GroomigPro_Demo.mp4',
        label: {
          it: 'Demo video GroomingPro',
          en: 'GroomingPro Demo Video',
        },
      },
    ],
    images: [
      {
        src: '/media/projects/groomingpro/Home_Calendar.png',
        alt: {
          it: 'Calendario operativo settimanale con stati appuntamento e blocchi orari',
          en: 'Weekly operational calendar with color-coded appointments and break blocks',
        },
      },
      {
        src: '/media/projects/groomingpro/Booking_Info.png',
        alt: {
          it: 'Scheda dettaglio prenotazione con azioni rapide e stato',
          en: 'Booking details modal with status transitions and quick actions',
        },
      },
      {
        src: '/media/projects/groomingpro/Clients_list.png',
        alt: {
          it: 'CRM clienti e profili multi-animale con segmentazione automatica',
          en: 'Client and multi-pet CRM with automatic customer segmentation',
        },
      },
      {
        src: '/media/projects/groomingpro/Automatic_Messages_Configuration.png',
        alt: {
          it: 'Dashboard coda messaggi automatici e stato scheduler multicanale',
          en: 'Automatic messages queue dashboard and multi-channel scheduler status',
        },
      },
      {
        src: '/media/projects/groomingpro/Whatsapp.jpeg',
        alt: {
          it: 'Notifiche interattive e flussi prenotazione su WhatsApp Business',
          en: 'Interactive WhatsApp Business notifications and booking confirmation flows',
        },
      },
      {
        src: '/media/projects/groomingpro/Telegram.jpeg',
        alt: {
          it: 'Notifiche e comandi operativi su Telegram Bot',
          en: 'Operational alerts and notifications on Telegram Bot',
        },
      },
      {
        src: '/media/projects/groomingpro/Home_Calendar_Notification.png',
        alt: {
          it: 'Calendario con centro notifiche in tempo reale via Socket.IO',
          en: 'Calendar view with real-time Socket.IO notification center',
        },
      },
      {
        src: '/media/projects/groomingpro/Booking_List.png',
        alt: {
          it: 'Lista prenotazioni filtrabile per stato, cliente e servizio',
          en: 'Filterable booking list by status, client, and grooming service',
        },
      },
      {
        src: '/media/projects/groomingpro/Manal_EntryBooking.png',
        alt: {
          it: 'Wizard creazione prenotazione con matrice tempi per taglia e pelo',
          en: 'Manual booking wizard with duration matrix by pet size and coat',
        },
      },
      {
        src: '/media/projects/groomingpro/Messages_Ruels.png',
        alt: {
          it: 'Configurazione regole e trigger per promemoria automatici',
          en: 'Automated message rules and scheduling triggers configuration',
        },
      },
      {
        src: '/media/projects/groomingpro/Shop_And_Messages_App_Configuration.png',
        alt: {
          it: 'Impostazioni salone e integrazioni canali di messaggistica',
          en: 'Salon settings and messaging channel integrations',
        },
      },
      {
        src: '/media/projects/groomingpro/DesktopNotificationWithPersonalizedSounds.png',
        alt: {
          it: 'Notifiche desktop con avvisi sonori personalizzati',
          en: 'Desktop notifications with personalized sound alerts',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Piattaforma gestionale multi-tenant per saloni di toelettatura con calendario real-time, CRM e automazione WhatsApp/Telegram.',
        role: 'Product Engineer',
        did: [
          'Sviluppata l’interfaccia React/TypeScript con FullCalendar, notifiche istantanee via Socket.IO e wizard prenotazione basato su matrice tempi (servizio, taglia, pelo).',
          'Implementata coda asincrona su DB con lock atomico e backoff esponenziale per invii via WhatsApp Business API v22.0, Telegram Bot ed email SMTP.',
          'Integrati WhatsApp Flows end-to-end encrypted (RSA-OAEP + AES-GCM) per permettere ai clienti di confermare o gestire gli appuntamenti in chat.',
        ],
      },
      en: {
        summary:
          'Multi-tenant operations platform for pet grooming salons with real-time scheduling, CRM, and WhatsApp/Telegram automation.',
        role: 'Product Engineer',
        did: [
          'Built the React/TypeScript console with FullCalendar, live Socket.IO alerts, client/pet CRM, and a dynamic duration-matrix booking wizard.',
          'Implemented a DB-backed outbound queue with atomic locking and exponential backoff across WhatsApp Cloud API v22.0, Telegram Bot, and async SMTP.',
          'Integrated end-to-end encrypted WhatsApp Flows (RSA-OAEP + AES-GCM) so customers can confirm or manage bookings directly from chat.',
        ],
      },
    },
  },
  {
    id: 'hapgree',
    title: 'Hapgree',
    period: '2024 – 2026',
    tech: ['Flutter', 'Dart', 'TypeScript', 'Fastify', 'MySQL', 'Prisma', 'OCR', 'OpenAPI', 'Firebase'],
    links: [{ label: 'Sito web', url: 'https://www.hapgree.com/' }],
    videos: [
      {
        url: '/media/projects/hapgree/Hapgree_Demo.mp4',
        label: {
          it: 'Demo video Hapgree',
          en: 'Hapgree Demo Video',
        },
      },
    ],
    images: [
      {
        src: '/media/projects/hapgree/Onboarding.jpeg',
        alt: {
          it: 'Flusso di onboarding mobile di HapGree sugli obiettivi di sostenibilità',
          en: 'HapGree mobile onboarding flow introducing sustainability goals',
        },
      },
      {
        src: '/media/projects/hapgree/HomePage_Recap.jpeg',
        alt: {
          it: 'Dashboard principale con anello settimanale CO2 e riepilogo giornaliero',
          en: 'Main dashboard with weekly CO2 progress ring and daily summary',
        },
      },
      {
        src: '/media/projects/hapgree/HomePage_reacp_Movement.jpeg',
        alt: {
          it: 'Feed attività recenti e metriche di mobilità sincronizzate',
          en: 'Recent CO2 activities feed and synced physical movement metrics',
        },
      },
      {
        src: '/media/projects/hapgree/Background_Movement_Tracker.jpeg',
        alt: {
          it: 'Tracker mobilità in background con mappa live e tachimetro',
          en: 'Background mobility tracker with live route map and speedometer',
        },
      },
      {
        src: '/media/projects/hapgree/Background_MOvement_Tracker_Statistics.jpeg',
        alt: {
          it: 'Statistiche di guida: distanza, velocità media e driving score',
          en: 'Driving analysis statistics: distance, average speed, and driving score',
        },
      },
      {
        src: '/media/projects/hapgree/FitnessAPp_Integration.jpeg',
        alt: {
          it: 'Integrazione nativa con Google Health Connect e Apple Health',
          en: 'Native integration with Google Health Connect and Apple Health',
        },
      },
      {
        src: '/media/projects/hapgree/Barcode__scanning.jpeg',
        alt: {
          it: 'Scansione codici a barre alimentari con database OpenFoodFacts',
          en: 'Food barcode scanning integrated with OpenFoodFacts CO2 data',
        },
      },
      {
        src: '/media/projects/hapgree/AI_resarch_fallback.jpeg',
        alt: {
          it: 'Ricerca fallback AI per prodotti alimentari non presenti in cache',
          en: 'AI/database fallback lookup for uncached food products',
        },
      },
      {
        src: '/media/projects/hapgree/Recipes_Extracted.jpeg',
        alt: {
          it: 'Estrazione OCR su scontrino e calcolo CO2 riga per riga',
          en: 'On-device receipt OCR extraction and line-by-line CO2 calculation',
        },
      },
      {
        src: '/media/projects/hapgree/ChallengesAndRewards.jpeg',
        alt: {
          it: 'Sfide giornaliere e settimanali con timer e riscatto premi',
          en: 'Daily and weekly CO2 challenges with countdowns and reward claiming',
        },
      },
      {
        src: '/media/projects/hapgree/Groups.jpeg',
        alt: {
          it: 'Gruppi CO2 pubblici e privati con codici d’invito',
          en: 'Public and private CO2 groups with invite codes',
        },
      },
      {
        src: '/media/projects/hapgree/Leaderbords.jpeg',
        alt: {
          it: 'Classifiche a podio globali, giornaliere, settimanali e mensili',
          en: 'Podium-style leaderboards filterable by global and time periods',
        },
      },
      {
        src: '/media/projects/hapgree/OffsettingProgects.jpeg',
        alt: {
          it: 'Catalogo progetti verificati di compensazione CO2',
          en: 'Verified carbon-offsetting projects catalog',
        },
      },
      {
        src: '/media/projects/hapgree/Amount_Offsetting.jpeg',
        alt: {
          it: 'Calcolatore compensazione EUR-to-kg CO2 con preset temporali',
          en: 'Custom EUR-to-kg CO2 compensation calculator with presets',
        },
      },
      {
        src: '/media/projects/hapgree/Paypal_offsetting.jpeg',
        alt: {
          it: 'Checkout compensazione CO2 integrato con PayPal e carta',
          en: 'Carbon offsetting checkout integrated with PayPal and card',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Pipeline OCR e caching multi-livello per calcolare l’impronta CO2 della spesa partendo da una sola foto dello scontrino.',
        role: 'Product & Mobile Engineer Consultant',
        did: [
          'Progettati oltre 100 flussi UI/UX web e mobile per rendere leggibili dati complessi di carbon accounting.',
          'Sostituita la scansione manuale dei singoli codici a barre con OCR su scontrino intero e parsing AI riga per riga.',
          'Realizzato middleware a 3 livelli (cache locale → OpenFoodFacts API → stima AI con salvataggio), riducendo del 65% errori e dati mancanti.',
        ],
      },
      en: {
        summary:
          'Receipt OCR and 3-tier AI caching pipeline turning a single grocery receipt photo into a line-by-line CO2 footprint.',
        role: 'Product & Mobile Engineer Consultant',
        did: [
          'Engineered 100+ web and mobile UI/UX workflows translating regulatory carbon calculations into everyday user journeys.',
          'Replaced tedious item-by-item barcode scanning with full-receipt OCR and AI line-item parsing.',
          'Built a 3-tier middleware architecture (local cache → OpenFoodFacts API → AI estimation fallback), cutting input errors and gaps by 65%.',
        ],
      },
    },
  },
  {
    id: 'cardefender',
    title: 'cARdefender',
    period: '2024 – 2025',
    tech: ['Unity', 'C#', 'C++', 'ZED 2 Stereo SDK', 'Computer Vision (YOLO)', 'Mixed Reality', 'HCI'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Everysimo/cARdefender' },
      { label: 'Demo video', url: 'https://www.youtube.com/watch?v=6SNgpwjNY0M' },
      { label: 'Paper IEEE', url: 'https://ieeexplore.ieee.org/abstract/document/11236242' },
    ],
    videos: [
      {
        url: '/media/projects/cARdefender/cARdefender_Demo.mp4',
        label: {
          it: 'Demo video cARdefender (Mixed Reality in auto)',
          en: 'cARdefender Demo Video (In-Vehicle MR)',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Gioco Mixed Reality in auto (Unity, ZED 2 Stereo SDK, C++) validato in 20 sessioni reali di guida; Best Poster a IEEE ISMAR 2025.',
        role: 'Lead HCI & Mixed Reality Researcher',
        did: [
          'Con una borsa competitiva Erasmus+ all’HCI Lab di Glasgow (con Prof. Stephen Brewster), ho avviato la ricerca sull’interazione MR in auto poi pubblicata e premiata Best Poster a IEEE ISMAR 2025.',
          'In veicoli in movimento accelerazioni e curve causavano drift e cinetosi: ho sviluppato cARdefender in Unity, C#, ZED 2 Stereo SDK e algoritmi C++ di spatial mapping con ancoraggio resistente al moto del veicolo.',
          'Ho validato il tracking spaziale e la riduzione della cinetosi eseguendo 20 sessioni reali di test alla guida in veicoli in movimento tra Glasgow e Salerno.',
        ],
      },
      en: {
        summary:
          'In-vehicle Mixed Reality game (Unity, ZED 2 Stereo SDK, C++) validated across 20 real-world driving sessions; Best Poster at IEEE ISMAR 2025.',
        role: 'Lead HCI & Mixed Reality Researcher',
        did: [
          'Supported by a competitive Erasmus+ grant at the University of Glasgow HCI Lab (with Prof. Stephen Brewster), I initiated in-vehicle MR research that earned Best Poster at IEEE ISMAR 2025.',
          'Inside moving cars, acceleration and turns caused severe tracking drift and motion sickness; I built cARdefender using Unity, C#, ZED 2 Stereo SDK, and C++ spatial mapping algorithms coupled with motion-aware anchoring.',
          'Validated in-car spatial tracking and passenger comfort across 20 real-world driving test sessions inside moving vehicles.',
        ],
      },
    },
  },
  {
    id: 'botanic-ar',
    title: 'Botanic AR',
    period: '2023 – 2024',
    tech: ['Unity', 'C#', 'Meta Quest 3', 'Augmented Reality', 'Multi-User Sync', 'HCI'],
    links: [
      { label: 'Demo video', url: 'https://www.youtube.com/watch?v=5CqmI_l-LuI' },
      { label: 'Paper IEEE', url: 'https://ieeexplore.ieee.org/abstract/document/10536455' },
    ],
    copy: {
      it: {
        summary:
          'Gioco AR cooperativo multiplayer co-locato su Meta Quest 3 (Unity/C#), presentato con demo live e pubblicato a IEEE VR 2024.',
        role: 'Lead AR/MR Developer & Researcher',
        did: [
          'I giochi AR co-locati soffrono spesso di drift spaziale tra visori nella stessa stanza: ho progettato BotanicAR in Unity e C# per Meta Quest 3 sincronizzando in tempo reale gli oggetti virtuali condivisi per combattere una pianta carnivora gigante.',
          'Il sistema è stato pubblicato in un paper peer-reviewed e dimostrato dal vivo alla conferenza internazionale IEEE VR 2024.',
        ],
      },
      en: {
        summary:
          'Co-located multiplayer cooperative AR game for Meta Quest 3 (Unity/C#), demonstrated live and published at IEEE VR 2024.',
        role: 'Lead AR/MR Developer & Researcher',
        did: [
          'Co-located AR games often suffer from spatial drift across headsets in the same room; I engineered BotanicAR in Unity and C# for Meta Quest 3 with real-time spatial synchronization of shared virtual objects to fight a giant carnivorous plant.',
          'Published a peer-reviewed paper and demonstrated the live system at IEEE VR 2024.',
        ],
      },
    },
  },
  {
    id: 'metaclass-business',
    title: 'MetaClass for Business',
    period: '2023 – 2024',
    tech: ['Agile / Scrum', 'Jira', 'GitHub Actions', 'CI/CD', 'Checkstyle'],
    links: [{ label: 'GitHub', url: 'https://github.com/Everysimo/MetaClass' }],
    copy: {
      it: {
        summary:
          'Coordinamento Agile/Scrum e automazione CI/CD per una piattaforma enterprise sviluppata da un team di 6 ingegneri.',
        role: 'Product Owner & Project Manager',
        did: [
          'Strutturato il backlog Jira con epiche, user story, criteri di accettazione e sprint bisettimanali con retrospettive.',
          'Creata matrice dei rischi e monitoraggio stime consegnando il 100% delle milestone nei tempi.',
          'Configurate pipeline CI/CD su GitHub Actions con analisi statica Checkstyle, test automatici e review obbligatorie sui PR.',
        ],
      },
      en: {
        summary:
          'Agile/Scrum delivery and CI/CD quality governance for a full-stack platform built by a team of 6 engineers.',
        role: 'Product Owner & Project Manager',
        did: [
          'Ran Jira as single source of truth with epics, strict acceptance criteria, risk tracking, and 2-week sprint cadences.',
          'Delivered 100% of planned sprint milestones and release candidates on schedule.',
          'Configured GitHub Actions CI/CD gates with Checkstyle static analysis, automated tests, and mandatory PR reviews.',
        ],
      },
    },
  },
  {
    id: 'metaclass-vr',
    title: 'MetaClass / LearningVerse',
    period: '2022 – 2023',
    tech: ['Unity (AR/VR)', 'C#', 'Distributed Systems', 'Digital Twin'],
    links: [
      { label: 'Demo video', url: 'https://www.youtube.com/watch?v=zg96r_FWlZ4' },
      {
        label: 'Articolo Key4biz',
        url: 'https://www.key4biz.it/app-challenge-2023-due-premi-al-team-di-studenti-guidati-da-engineering-con-la-app-metaclass/435623/',
      },
    ],
    copy: {
      it: {
        summary:
          'Workspace VR collaborativo su Meta Quest (30+ utenti simultanei; LearningVerse monetizzato con contratto da €8.000 per corso da 40h a Salerno).',
        role: 'VR & Distributed Systems Engineer',
        did: [
          'Realizzato in Unity un campus virtuale Digital Twin con aula didattica, area social e simulazione antincendio interattiva.',
          'Costruite pipeline di rete C# a bassa latenza in Unity per sincronizzare 100 oggetti 3D interattivi su 20 utenti VR simultanei (LearningVerse) e scalate fino a 30+ utenti.',
          'Ottenuto un contratto di licenza da €8.000 per un programma UE (corso di 40 ore all’Università di Salerno) dopo i 2 premi vinti all’App Challenge Hackathon 2023.',
        ],
      },
      en: {
        summary:
          'Collaborative Meta Quest VR workspace (30+ concurrent users; LearningVerse monetized via €8,000 licensing contract for a 40-hour Salerno course).',
        role: 'VR & Distributed Systems Engineer',
        did: [
          'Built a Unity Digital Twin campus featuring a lecture hall, social zone, and interactive fire-safety training stage.',
          'Engineered low-latency C# networking pipelines in Unity synchronizing 100 interactable 3D objects across 20 concurrent VR users (LearningVerse), scaling to 30+ users.',
          'Secured an €8,000 software licensing contract for an EU-funded integration program (40-hour course at University of Salerno) following 2 awards at App Challenge Hackathon 2023.',
        ],
      },
    },
  },
  {
    id: 'travelty',
    title: 'Travelty (IUM)',
    period: '2022',
    tech: ['Figma', 'UX/UI Design', 'HCI', 'Accessibility', 'Mobile App'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Everysimo/IUM-2022-travelty' },
      {
        label: 'Figma (1.3k+ users)',
        url: 'https://www.figma.com/community/file/1228772501955251081/community-based-travel-app',
      },
    ],
    copy: {
      it: {
        summary:
          'App community-based per scoprire e valutare luoghi in città con focus su affidabilità delle recensioni, trasporti e accessibilità (1.3k+ utenti su Figma).',
        role: 'UX/UI Designer & Mobile Developer',
        did: [
          'Progettata piattaforma UGC per condividere luoghi di interesse (ristoranti, bar, parchi, musei) con foto, contatti, posizione e servizi offerti.',
          'Implementato doppio sistema di valutazione: upvote/downvote per far emergere le info più affidabili (filtrando recensioni false) e rating 1–5 stelle.',
          'Integrate guide di navigazione urbana (trasporto pubblico, bus/treni, percorsi auto/bici) e schede di accessibilità per utenti con disabilità motorie (rampe, ascensori, bagni e parcheggi).',
        ],
      },
      en: {
        summary:
          'Community-based travel and city-guide app focused on crowd-verified reliability, transit navigation, and accessibility (1.3k+ Figma Community users).',
        role: 'UX/UI Designer & Mobile Developer',
        did: [
          'Designed a user-generated city guide to share places of interest (restaurants, shops, parks, museums) with photos, contacts, and service details.',
          'Built a dual rating system combining upvote/downvote credibility ranking (filtering fake or inappropriate reviews) with 1–5 star place ratings.',
          'Added city transit and route tips (bus, train, driving, cycling) plus dedicated wheelchair accessibility info (ramps, elevators, restrooms, and parking).',
        ],
      },
    },
  },
  {
    id: 'muxi',
    title: 'Muxi',
    period: '2023',
    tech: ['Python', 'BERT', 'NER', 'FastAPI', 'NLP', 'Unity (AR/VR)'],
    links: [{ label: 'GitHub', url: 'https://github.com/Everysimo/Muxi_SE4AI' }],
    videos: [
      {
        url: '/media/projects/muxi/Muxi_Demo.mp4',
        label: {
          it: 'Demo video Muxi (Voice Assistant VR)',
          en: 'Muxi Demo Video (VR Voice Assistant)',
        },
      },
    ],
    copy: {
      it: {
        summary:
          'Per velocizzare i meeting in VR (MetaCUX), ho realizzato un assistente vocale basato su BERT, NER e FastAPI su un dataset aumentato di 900 frasi, ottenendo il 95,5% di precisione sugli intenti e riducendo i tempi di esecuzione del ~60%.',
        role: 'AI & VR Systems Engineer',
        did: [
          'Sviluppata pipeline NLP basata su BERT e Named Entity Recognition (NER) addestrata su un dataset aumentato di 900 frasi per comandi vocali in ambienti VR (MetaCUX).',
          'Esposto il servizio di inferenza tramite API FastAPI a bassa latenza integrata nel workspace collaborativo VR.',
          'Raggiunto il 95,5% di precisione sul riconoscimento degli intenti riducendo i tempi operativi nei meeting VR del ~60%.',
        ],
      },
      en: {
        summary:
          'To streamline VR meetings (MetaCUX), I built a voice assistant using BERT, NER, and FastAPI on a 900-phrase augmented dataset, achieving 95.5% intent precision and cutting task times by ~60%.',
        role: 'AI & VR Systems Engineer',
        did: [
          'Built a BERT + Named Entity Recognition (NER) pipeline trained on a 900-phrase augmented dataset for hands-free VR meeting commands (MetaCUX).',
          'Served low-latency intent and entity inference via FastAPI integrated directly with the collaborative VR workspace.',
          'Achieved 95.5% intent precision and reduced in-meeting task completion times by ~60%.',
        ],
      },
    },
  },
  {
    id: 'darkpattern-thesis',
    title: 'DarkPattern_Thesis',
    period: '2022',
    tech: ['Python', 'NLP', 'TF-IDF', 'Scikit-learn', 'LinearSVC', 'Web Scraping'],
    links: [{ label: 'GitHub', url: 'https://github.com/Everysimo/DarkPattern_Thesis' }],
    copy: {
      it: {
        summary:
          'Per classificare 15 tipologie di dark pattern web, ho sviluppato una pipeline NLP in Python (TF-IDF, over-sampling, 5 modelli) validata con Stratified K-Fold, raggiungendo il 94,7% di accuratezza con LinearSVC e un training 6x più rapido.',
        role: 'BSc Thesis Researcher',
        did: [
          'Costruita pipeline NLP in Python con vettorizzazione TF-IDF e tecniche di over-sampling per gestire lo sbilanciamento tra 15 categorie di dark pattern web.',
          'Addestrati e confrontati 5 classificatori di Machine Learning con validazione Stratified K-Fold.',
          'Ottenuto il 94,7% di accuratezza con LinearSVC riducendo di 6x i tempi di fitting rispetto ai modelli più pesanti.',
        ],
      },
      en: {
        summary:
          'To classify 15 web dark pattern types, I built a Python NLP pipeline (TF-IDF, over-sampling, 5 models) validated via Stratified K-Fold, reaching 94.7% accuracy with LinearSVC and 6x faster fitting.',
        role: 'BSc Thesis Researcher',
        did: [
          'Built a Python NLP classification pipeline with TF-IDF vectorization and over-sampling across 15 web dark pattern categories.',
          'Benchmarked 5 Machine Learning models using Stratified K-Fold cross-validation.',
          'Reached 94.7% classification accuracy with LinearSVC and 6x faster model fitting.',
        ],
      },
    },
  },
];
