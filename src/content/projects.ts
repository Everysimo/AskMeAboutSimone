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
    tech: ['AI Analytics', 'Banking Feeds', 'Invoice Ingestion', 'Cash-Flow Forecasting'], // TODO contenuti: sostituire con lo stack tecnico esatto
    links: [{ label: 'Sito web', url: 'https://www.miocfo.com/' }],
    copy: {
      it: {
        summary:
          'Piattaforma di intelligenza finanziaria per PMI e commercialisti con monitoraggio cassa in tempo reale e previsioni di runway.',
        role: 'Architect & Product Engineer',
        did: [
          'Integrati flussi bancari live normalizzando le transazioni in un modello dati finanziario unificato.',
          'Costruita la pipeline di ingestion e riconciliazione automatica delle fatture.',
          'Realizzate dashboard event-driven per monitorare liquidità, burn rate e scadenze in tempo reale.',
          'Integrati modelli ML di forecasting del cash runway su più scenari e reportistica automatica per commercialisti e imprenditori.',
        ],
      },
      en: {
        summary:
          'AI financial intelligence platform for SMEs and accountants with real-time cash-flow monitoring and predictive runway forecasting.',
        role: 'Architect & Product Engineer',
        did: [
          'Connected live banking feeds and normalized transaction streams into a unified financial data model.',
          'Built automated invoice ingestion and reconciliation workflows to cut manual bookkeeping.',
          'Implemented event-driven dashboards tracking liquidity, burn rate, and upcoming obligations.',
          'Integrated ML-driven cash runway forecasting across spend scenarios plus scheduled executive reporting.',
        ],
      },
    },
  },
  {
    id: 'commigo',
    title: 'Commigo',
    period: '2024 – 2026',
    tech: ['React', 'Node.js', 'WebSocket', 'Docker'],
    links: [{ label: 'Sito web', url: 'https://www.commigo.it' }],
    copy: {
      it: {
        summary:
          'Startup SaaS B2B co-fondata da zero per il coinvolgimento interattivo in tempo reale durante fiere ed eventi aziendali.',
        role: 'Co-Founder & Forward Deployed Product Engineer',
        did: [
          'Guidata la technical discovery presso oltre 10 clienti enterprise B2B trasformando i bisogni operativi in flussi di produzione (€30.000+ di ricavi).',
          'Analizzata la telemetria live su 15+ eventi (500+ utenti attivi), individuando l’attrito nell’onboarding e sostituendo la registrazione con un accesso guest zero-install (-40% tempo di accesso).',
          'Progettata l’infrastruttura WebSocket real-time su Node.js, React e Docker mantenendo il 99,9% di uptime sotto picchi di concorrenza.',
        ],
      },
      en: {
        summary:
          'B2B SaaS startup co-founded from scratch for real-time interactive audience engagement across enterprise events.',
        role: 'Co-Founder & Forward Deployed Product Engineer',
        did: [
          'Led technical discovery across 10+ enterprise B2B clients, turning operational needs into production workflows (€30,000+ commercial revenue).',
          'Analyzed live interaction telemetry across 15+ events (500+ active users) and shipped a zero-install guest join flow that cut onboarding time by 40%.',
          'Architected real-time WebSocket state synchronization on Node.js, React, and Docker, sustaining 99.9% uptime under peak concurrency.',
        ],
      },
    },
  },
  {
    id: 'fitrats',
    title: 'FitRats',
    period: '', // TODO contenuti: aggiungere periodo esatto
    tech: ['Flutter', 'Dart', 'Riverpod 3', 'go_router', 'OpenAPI', 'WebAssembly'],
    links: [], // TODO contenuti: aggiungere link pubblico o repository se disponibile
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
    ],
    copy: {
      it: {
        summary:
          'Piattaforma multipiattaforma (Flutter Web & Mobile) per personal trainer, atleti e admin con authoring avanzato delle schede.',
        role: 'Product Engineer',
        did: [
          'Progettata l’architettura Feature-First Evolved MVVM con Riverpod 3, GoRouter e ruoli separati (Coach, Client, Admin) da un’unica codebase.',
          'Implementato il builder schede multi-settimana con 7 metodologie (Normal, Super Set, Circuit, Back Off, Drop Set, AMRAP, EMOM), progressioni e analisi volume muscolare.',
          'Realizzato onboarding con link d’invito e QR magic-link, esportazione PDF personalizzabile e app mobile per tracciare serie e check-in.',
        ],
      },
      en: {
        summary:
          'Cross-platform coaching and workout-authoring platform built in Flutter (Web & Mobile) for coaches, clients, and admins.',
        role: 'Product Engineer',
        did: [
          'Structured a Feature-First Evolved MVVM architecture with Riverpod 3, GoRouter role guards, and 19 feature modules from a single codebase.',
          'Built the multi-week workout creator supporting 7 block types (Normal, Super Set, Circuit, Back Off, Drop Set, AMRAP, EMOM), progressions, and muscle-volume analytics.',
          'Delivered QR magic-link client onboarding, customizable PDF plan export, and a mobile workout execution and check-in experience.',
        ],
      },
    },
  },
  {
    id: 'groomingpro',
    title: 'GroomingPro',
    period: '', // TODO contenuti: aggiungere periodo esatto
    tech: ['React', 'TypeScript', 'Zustand', 'FullCalendar', 'Flask', 'PostgreSQL', 'Socket.IO', 'WhatsApp API', 'Telegram', 'Docker'],
    links: [], // TODO contenuti: aggiungere link pubblico o repository se disponibile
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
    tech: ['OCR', 'AI Parsing', 'Middleware Cache', 'Mobile & Web UX'],
    links: [], // TODO contenuti: aggiungere link app/sito se pubblico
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
    tech: ['Unity', 'C#', 'Computer Vision (YOLO)', 'Mixed Reality', 'HCI'],
    links: [
      { label: 'Demo video', url: 'https://www.youtube.com/watch?v=6SNgpwjNY0M' },
      { label: 'Paper IEEE', url: 'https://ieeexplore.ieee.org/abstract/document/11236242' },
    ],
    copy: {
      it: {
        summary:
          'Sistema di Mixed Reality in auto con object tracking in tempo reale, premiato Best Poster a IEEE ISMAR 2025 in Corea del Sud.',
        role: 'Lead HCI & Mixed Reality Researcher',
        did: [
          'Avviato durante lo scambio all’HCI Lab dell’Università di Glasgow (con Prof. Stephen Brewster) e sviluppato come tesi magistrale.',
          'Sviluppato in Unity e C# un sistema MR che accoppia tracking Computer Vision e ancoraggio spaziale resistente ad accelerazioni e curve.',
          'Progettate e validate con test su utenti a Glasgow e Salerno euristiche visive per ridurre la cinetosi dei passeggeri.',
        ],
      },
      en: {
        summary:
          'In-vehicle Mixed Reality system coupling real-time computer vision with motion-comfort heuristics; Best Poster at IEEE ISMAR 2025.',
        role: 'Lead HCI & Mixed Reality Researcher',
        did: [
          'Initiated during an HCI Lab traineeship at the University of Glasgow (with Prof. Stephen Brewster) and expanded as MSc thesis research.',
          'Built a Unity/C# Mixed Reality game pairing real-time object tracking with vehicle-motion-aware spatial anchoring.',
          'Designed and validated motion-sickness mitigations through user trials in Glasgow and Salerno, winning Best Poster at IEEE ISMAR 2025.',
        ],
      },
    },
  },
  {
    id: 'botanic-ar',
    title: 'Botanic AR',
    period: '2023 – 2024',
    tech: ['Augmented Reality', 'Multi-User Sync', 'HCI'],
    links: [
      { label: 'Demo video', url: 'https://www.youtube.com/watch?v=5CqmI_l-LuI' },
      { label: 'Paper IEEE', url: 'https://ieeexplore.ieee.org/abstract/document/10536455' },
    ],
    copy: {
      it: {
        summary:
          'Piattaforma di Realtà Aumentata cooperativa multi-utente a bassa latenza, presentata dal vivo a IEEE VR 2024.',
        did: [
          'Progettato un sistema AR condiviso co-locato con sincronizzazione spaziale e interazione in tempo reale nello stesso spazio fisico.',
          'Pubblicato e presentato con dimostrazione live a IEEE VR 2024.',
        ],
      },
      en: {
        summary:
          'Low-latency co-located multi-user Augmented Reality platform presented and demonstrated live at IEEE VR 2024.',
        did: [
          'Engineered a co-located cooperative AR system with real-time spatial synchronization in shared physical spaces.',
          'Published and demonstrated live at IEEE VR 2024.',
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
          'Workspace VR collaborativo per 30+ utenti simultanei, vincitore di 2 premi all’App Challenge Hackathon 2023 con Engineering Group.',
        role: 'VR & Distributed Systems Engineer',
        did: [
          'Realizzato in Unity un campus virtuale Digital Twin con aula didattica, area social e simulazione antincendio interattiva.',
          'Implementata sincronizzazione distribuita in tempo reale con voce e interazione spaziale per oltre 30 utenti VR.',
          'Vinti 1° Premio Giuria Tecnica e Premio Giuria Giovani all’App Challenge Hackathon 2023.',
        ],
      },
      en: {
        summary:
          'Collaborative VR workspace supporting 30+ concurrent users; double winner at App Challenge Hackathon 2023.',
        role: 'VR & Distributed Systems Engineer',
        did: [
          'Built a Unity Digital Twin campus featuring a lecture hall, social zone, and interactive fire-safety training stage.',
          'Implemented distributed real-time state sync with voice and spatial interaction for 30+ concurrent VR users.',
          'Won both 1st Prize Technical Jury and Young Jury Prize at App Challenge Hackathon 2023 with Engineering Group Metaverse Lab.',
        ],
      },
    },
  },
];
