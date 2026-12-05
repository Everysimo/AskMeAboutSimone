import type { Locale } from '../i18n';

/**
 * COME AGGIORNARE IL PROFILO:
 * Modifica i campi dentro `PROFILE.it` e `PROFILE.en` qui sotto.
 * Ricorda di allineare anche `knowledge/01-profile-experience-education.md`
 * affinché il chatbot risponda con le stesse informazioni aggiornate.
 */

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  place: string;
  url?: string;
  projectIds?: string[];
  highlights: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  grade?: string;
  url?: string;
  projectId?: string;
  highlights: string[];
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  url?: string;
  projectId?: string;
}

export interface AwardItem {
  title: string;
  by: string;
  date: string;
  url?: string;
  summary: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface BeyondWorkItem {
  title: string;
  text: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  awards: AwardItem[];
  skills: SkillGroup[];
  languages: { name: string; level: string }[];
  logistics: string[];
  beyondWork: BeyondWorkItem[];
}

export const PROFILE: Record<Locale, ProfileData> = {
  it: {
    name: 'Simone Spera',
    headline: 'Product & Forward Deployed Engineer',
    location: 'Grottaminarda (AV), Italia — Cittadino UE',
    summary:
      'Product & Forward Deployed Engineer e co-fondatore di Commigo SRL (SaaS B2B). Laurea magistrale in Informatica (110 e lode) con focus su Human-Computer Interaction e Applied AI: porto in produzione pipeline LLM/OCR e architetture full-stack TypeScript, React e Python partendo dalla discovery con il cliente.',
    experience: [
      {
        company: 'MioCFO',
        role: 'Co-Creator & Lead Developer',
        period: 'Apr 2026 – Presente',
        place: 'Italia',
        url: 'https://www.miocfo.com/',
        projectIds: ['miocfo'],
        highlights: [
          'Le PMI gestivano la cassa su fogli di calcolo frammentati; ho progettato MioCFO da zero con TypeScript, React 18, Tailwind CSS, Jotai, NestJS 11, Fastify, Prisma 7 e PostgreSQL, configurando code asincrone, recovery dei task su DB e advisory lock su PostgreSQL per parsare oltre 1.000 documenti finanziari.',
          'Gli estratti conto PDF complessi mettevano in crisi le estrazioni LLM standard: ho costruito una pipeline multi-agente con LangGraph e Gemini, riconciliazione deterministica con Zod e tracing Langfuse, raggiungendo il 95% di accuratezza e affiancando una UX di rapid-review per le correzioni manuali.',
          'Confrontandomi ogni settimana con 20 PMI in beta alla ricerca di visibilità su P&L, cash runway e KPI (DSO/DPO/EBITDA), ho trasformato i loro feedback in iterazioni end-to-end immediate sul frontend ad architettura MVVM.',
        ],
      },
      {
        company: 'Commigo SRL',
        role: 'Founder & Lead Architect',
        period: 'Ago 2023 – Giu 2026',
        place: 'Fisciano (SA), Italia',
        url: 'https://www.commigo.it',
        projectIds: ['metaclass-vr', 'mateditpro'],
        highlights: [
          'MetaClass / LearningVerse e la piattaforma SaaS B2B WebSocket di Commigo nascevano per portare interazione multi-utente dal vivo su Meta Quest e web: ho ottenuto un contratto di licenza da €8.000 per un corso da 40 ore all’Università di Salerno (networking C#/Unity a bassa latenza su 100 oggetti 3D per 20 utenti VR) e scalato l’infrastruttura WebSocket su Node.js, React e Docker fino a 10+ clienti enterprise, €30.000+ di ricavi, 99,9% uptime, 500+ utenti e -40% tempi di onboarding.',
          'Per la produzione di cataloghi arredo interattivi, i flussi statici rallentavano i clienti: ho guidato architettura e sviluppo di MatEditPro (€9.000), un editor web 3D costruito con React, Three.js e WebGL.',
        ],
      },
      {
        company: 'FitRats',
        role: 'Co-Creator & Lead Developer',
        period: 'Gen 2026 – Mag 2026',
        place: 'Italia',
        projectIds: ['fitrats'],
        highlights: [
          'I personal trainer gestivano schede e progressi su strumenti scollegati: ho realizzato FitRats da zero in Flutter (WebAssembly & Mobile) con Riverpod 3, Evolved MVVM, GoRouter RBAC e OpenAPI su backend Node.js e PostgreSQL in Docker, integrando 7 metodologie di allenamento e analisi del volume muscolare.',
          'L’onboarding e la compilazione schede richiedevano troppo tempo; introducendo QR/magic-link, bozze offline ed export PDF e iterando con test diretti insieme a 10 personal trainer, ho snellito l’intero flusso fino alla produzione.',
        ],
      },
      {
        company: 'Hapgree SRL',
        role: 'Product & Mobile Engineer Consultant',
        period: 'Nov 2024 – Feb 2026',
        place: 'Italia',
        url: 'https://www.hapgree.com/',
        projectIds: ['hapgree'],
        highlights: [
          'Progettati oltre 100 flussi UI/UX web e mobile per rendere intuitivo il calcolo dell’impronta CO2.',
          'Guidato il rilascio di 3 pipeline automatiche di ingestion (OCR su dispositivo, parsing AI scontrini, telemetria in background), riducendo del 65% errori e inserimenti manuali.',
        ],
      },
      {
        company: 'Università di Salerno',
        role: 'Research Associate (AI & HCI)',
        period: 'Dic 2024 – Nov 2025',
        place: 'Fisciano (SA), Italia',
        url: 'https://www.unisa.it/',
        projectIds: ['cardefender', 'botanic-ar', 'muxi'],
        highlights: [
          'Nel laboratorio di ricerca servivano ambienti immersivi multi-utente affidabili: ho sviluppato piattaforme AR/VR cooperative—tra cui BotanicAR su Meta Quest 3 e simulazioni di sicurezza industriale in Unity e C#—co-autorando 5 paper peer-reviewed pubblicati a conferenze internazionali IEEE e ACM.',
          'Sviluppando 5 diversi prototipi AR/VR collaborativi emergevano duplicazioni e dataset disomogenei: ho standardizzato architetture modulari in C# e pipeline automatiche di etichettatura Computer Vision, riducendo del 40% i tempi di training.',
          'Durante studi utente e valutazioni di usabilità sull’interazione sociale in VR, i risultati accademici (GPA 4/4) mi hanno portato a ottenere una borsa di ricerca al Marte Media Lab durante la Magistrale.',
        ],
      },
      {
        company: 'University of Glasgow (HCI Lab)',
        role: 'Research Traineeship (Mixed Reality & HCI)',
        period: 'Mar 2024 – Lug 2024',
        place: 'Glasgow, Regno Unito',
        url: 'https://www.gla.ac.uk/',
        projectIds: ['cardefender'],
        highlights: [
          'Vincitore di una borsa competitiva Erasmus+ sotto la supervisione del Prof. Stephen Brewster, ho avviato una ricerca sull’interazione dei passeggeri in auto sfociata in un paper peer-reviewed a IEEE ISMAR (Best Poster Award a IEEE ISMAR 2025).',
          'In veicoli in movimento accelerazioni e curve causavano drift e cinetosi: ho sviluppato cARdefender in Unity, C#, ZED 2 Stereo SDK e algoritmi C++ di spatial mapping, validando il tracking spaziale in 20 sessioni reali di guida.',
        ],
      },
      {
        company: 'Istituto Secondario Aeclanum',
        role: 'Docente di Informatica',
        period: 'Gen 2023 – Mag 2023',
        place: 'Mirabella Eclano (AV), Italia',
        highlights: [
          'Progettato ed erogato un corso per 25 studenti su algoritmi, scripting Python e programmazione modulare di droni autonomi.',
        ],
      },
    ],
    education: [
      {
        school: 'Università degli Studi di Salerno',
        degree: 'Laurea Magistrale (LM-18) in Informatica — Software Engineering & IT Management',
        period: 'Ott 2022 – Set 2024',
        grade: '110/110 e lode',
        url: 'https://www.unisa.it/',
        projectId: 'cardefender',
        highlights: [
          'Tesi su sviluppo e valutazione UX di applicazioni AI e Mixed Reality; borsa di ricerca al Marte Media Lab (GPA 4/4) con focus su Agile/Scrum, Usabilità e Sistemi Distribuiti.',
        ],
      },
      {
        school: 'Università degli Studi di Salerno',
        degree: 'Laurea Triennale (L-31) in Informatica',
        period: 'Set 2019 – Set 2022',
        grade: '110/110 e lode',
        url: 'https://www.unisa.it/',
        projectId: 'darkpattern-thesis',
        highlights: [
          'Tesi sul rilevamento di Dark Pattern tramite web scraping, NLP per estrazione semantica e classificatori ML sul comportamento utente.',
        ],
      },
    ],
    publications: [
      {
        title: 'cARdefender',
        venue: 'IEEE ISMAR',
        year: '2025',
        url: 'https://ieeexplore.ieee.org/abstract/document/11236242',
        projectId: 'cardefender',
      },
      {
        title: 'BotanicAR',
        venue: 'IEEE VR',
        year: '2024',
        url: 'https://ieeexplore.ieee.org/abstract/document/10536455',
        projectId: 'botanic-ar',
      },
      { title: 'HCAI Frameworks in Mixed Reality', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Presence Measures in VR', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Multimodal Conversational Interface for CSCW', venue: 'ECSCW', year: '2024' },
      { title: 'Contextualized Experiential Language Learning', venue: 'CHItaly', year: '2023' },
      { title: 'Collaborative VR Safety Training', venue: 'AIxLS / CEUR-WS', year: '2023' },
      { title: 'MetaCUX: Collaboration in the Metaverse', venue: 'IFIP INTERACT', year: '2023', projectId: 'muxi' },
    ],
    awards: [
      {
        title: 'Best Poster Award — cARdefender',
        by: 'IEEE ISMAR 2025 (Daejeon, Corea del Sud)',
        date: 'Ott 2025',
        url: 'https://ieeexplore.ieee.org/abstract/document/11236242',
        summary:
          'Premiato per la ricerca su Mixed Reality in movimento e mitigazione della cinetosi avviata a Glasgow e completata a Salerno.',
      },
      {
        title: '1° Premio Giuria Tecnica & Premio Giuria Giovani — App Challenge 2023',
        by: 'Università di Salerno & Engineering Group (Metaverse Lab)',
        date: 'Feb 2023',
        url: 'https://www.key4biz.it/app-challenge-2023-due-premi-al-team-di-studenti-guidati-da-engineering-con-la-app-metaclass/435623/',
        summary:
          'Vinti 2 premi su 3 con MetaClass, piattaforma VR collaborativa Digital Twin sviluppata in Unity.',
      },
    ],
    skills: [
      {
        label: 'AI & Data Pipelines',
        items: ['Python', 'LLMs / Gemini API', 'LangGraph', 'Langfuse', 'Ollama', 'AI Agents', 'Computer Vision (YOLO)', 'NLP', 'OCR', 'Web Scraping'],
      },
      {
        label: 'Frontend & Mobile',
        items: ['TypeScript', 'React', 'Flutter', 'Dart', 'Riverpod', 'Jotai', 'Zustand', 'Tailwind CSS', 'Figma', 'Unity (AR/VR)', 'C#', 'HCI / UX'],
      },
      {
        label: 'Backend & Database',
        items: ['Node.js', 'NestJS', 'Fastify', 'Flask', 'Express', 'PostgreSQL', 'MySQL', 'SQLite', 'Prisma', 'Socket.IO / WebSocket', 'OpenAPI', 'Firebase'],
      },
      {
        label: 'DevOps, Integrazioni & Delivery',
        items: ['Docker', 'Puppeteer', 'GitHub Actions', 'CI/CD', 'Git / GitHub', 'Agile / Scrum', 'Jira', 'WhatsApp & Telegram APIs'],
      },
    ],
    languages: [
      { name: 'Italiano', level: 'Madrelingua' },
      { name: 'Inglese', level: 'Fluente (C1/C2)' },
    ],
    logistics: [
      'Autorizzato a lavorare in tutta l’UE senza visto (cittadino italiano)',
      'Richiede sponsorizzazione visto per il Regno Unito',
      'Disponibile al trasferimento (relocation)',
      'Modalità preferite: Remote o Hybrid',
    ],
    beyondWork: [
      {
        title: 'Pallavolo',
        text: 'Gioca a livello agonistico partecipando a campionati nel ruolo di centrale.', // TODO contenuti: squadra, categoria e anni
      },
      {
        title: 'Leadership internazionale Erasmus+',
        text: 'Oltre 10 progetti europei in tutta Europa, più volte Team Manager della delegazione italiana collaborando con oltre 300 youth worker su imprenditorialità, AI e team building.',
      },
      {
        title: 'Giochi da tavolo',
        text: 'Appassionato di giochi da tavolo strategici e cooperativi.',
      },
    ],
  },
  en: {
    name: 'Simone Spera',
    headline: 'Product & Forward Deployed Engineer',
    location: 'Grottaminarda (AV), Italy — EU Citizen',
    summary:
      'Product & Forward Deployed Engineer and B2B SaaS Co-Founder (Commigo SRL). MSc in Computer Science (110/110 with honours) specialized in HCI and Applied AI, bridging client-facing technical discovery with production LLM/OCR pipelines and full-stack TypeScript, React, and Python systems.',
    experience: [
      {
        company: 'MioCFO',
        role: 'Co-Creator & Lead Developer',
        period: 'Apr 2026 – Present',
        place: 'Italy',
        url: 'https://www.miocfo.com/',
        projectIds: ['miocfo'],
        highlights: [
          'SMEs were managing cash flow across fragmented spreadsheets, so I engineered MioCFO from zero to one with TypeScript, React 18, Tailwind CSS, Jotai, NestJS 11, Fastify, Prisma 7, and PostgreSQL—using async background queues, DB-backed task recovery, and PostgreSQL advisory locks to parse 1,000+ financial documents.',
          'Complex PDF bank statements frequently broke naive LLM extraction; I built a multi-agent LangGraph and Gemini pipeline with Zod deterministic reconciliation and Langfuse evals, reaching 95% categorization accuracy while adding a rapid-review UX fallback for frictionless manual fixes.',
          'Working weekly with 20 active SME beta users who needed real-time P&L, cash runway, and DSO/DPO/EBITDA visibility, I translated their feedback into immediate end-to-end iterations on our MVVM frontend architecture.',
        ],
      },
      {
        company: 'Commigo SRL',
        role: 'Founder & Lead Architect',
        period: 'Aug 2023 – Jun 2026',
        place: 'Fisciano (SA), Italy',
        url: 'https://www.commigo.it',
        projectIds: ['metaclass-vr', 'mateditpro'],
        highlights: [
          'MetaClass / LearningVerse and Commigo’s real-time WebSocket SaaS were built to bring live multi-user interaction to Meta Quest and web: I secured an €8,000 licensing contract for a 40-hour course at the University of Salerno (low-latency C#/Unity networking syncing 100 interactable 3D objects for 20 concurrent VR users) and scaled the Node.js, React, and Docker WebSocket platform to 10+ enterprise clients, €30,000+ revenue, 99.9% uptime, 500+ users, and 40% faster onboarding.',
          'Static catalog workflows were slowing down furniture clients; I led architecture and full-stack development of MatEditPro (€9,000), a web 3D editor built with React, Three.js, and WebGL for interactive furniture catalog production.',
        ],
      },
      {
        company: 'FitRats',
        role: 'Co-Creator & Lead Developer',
        period: 'Jan 2026 – May 2026',
        place: 'Italy',
        projectIds: ['fitrats'],
        highlights: [
          'Personal trainers were juggling disconnected tools for programming and client tracking, so I built FitRats from scratch in Flutter (WebAssembly & Mobile) with Riverpod 3, Evolved MVVM, GoRouter RBAC, and OpenAPI on a Dockerized Node.js and PostgreSQL backend—supporting 7 training block methodologies and weighted muscle-volume analytics.',
          'Client onboarding and plan authoring had too much friction; I shipped QR/magic-link access, offline draft persistence, and PDF export, iterating continuously through hands-on testing calls with 10 personal trainers from concept to production.',
        ],
      },
      {
        company: 'Hapgree SRL',
        role: 'Product & Mobile Engineer Consultant',
        period: 'Nov 2024 – Feb 2026',
        place: 'Italy',
        url: 'https://www.hapgree.com/',
        projectIds: ['hapgree'],
        highlights: [
          'Engineered 100+ web and mobile UI/UX workflows turning regulatory carbon accounting into clear user journeys.',
          'Delivered 3 automated data ingestion features (on-device OCR, AI receipt parsing, background telemetry), cutting manual errors by 65%.',
        ],
      },
      {
        company: 'University of Salerno',
        role: 'Research Associate (AI & HCI)',
        period: 'Dec 2024 – Nov 2025',
        place: 'Fisciano (SA), Italy',
        url: 'https://www.unisa.it/',
        projectIds: ['cardefender', 'botanic-ar', 'muxi'],
        highlights: [
          'Our research group needed reliable multi-user spatial environments, so I engineered cooperative AR/VR platforms—including BotanicAR on Meta Quest 3 and Unity/C# industrial safety simulations—coauthoring 5 peer-reviewed papers published at international IEEE and ACM conferences.',
          'Building 5 collaborative AR/VR prototypes revealed duplicated code and inconsistent datasets; I introduced modular C# component architectures and automated computer-vision data pipelines, cutting model training time by 40%.',
          'While running HCI user studies and usability evaluations on social interaction in VR, my academic standing (4/4 GPA) earned a research scholarship at Marte Media Lab during my Master’s studies.',
        ],
      },
      {
        company: 'University of Glasgow (HCI Lab)',
        role: 'Research Traineeship (Mixed Reality & HCI)',
        period: 'Mar 2024 – Jul 2024',
        place: 'Glasgow, UK',
        url: 'https://www.gla.ac.uk/',
        projectIds: ['cardefender'],
        highlights: [
          'After winning a competitive Erasmus+ research traineeship grant under Prof. Stephen Brewster, I investigated in-vehicle passenger interaction and published a peer-reviewed paper at IEEE ISMAR (Best Poster Award at IEEE ISMAR 2025).',
          'Inside moving vehicles, acceleration and turns caused severe tracking drift and motion sickness; I built cARdefender using Unity, C#, ZED 2 Stereo SDK, and C++ spatial mapping algorithms, validating in-car spatial tracking across 20 real-world driving test sessions.',
        ],
      },
      {
        company: 'Aeclanum Secondary School',
        role: 'Computer Science Instructor',
        period: 'Jan 2023 – May 2023',
        place: 'Mirabella Eclano (AV), Italy',
        highlights: [
          'Designed and taught a curriculum for 25 students covering algorithms, Python scripting, and autonomous drone programming.',
        ],
      },
    ],
    education: [
      {
        school: 'University of Salerno',
        degree: "Master's Degree (LM-18) in Computer Science — Software Engineering & IT Management",
        period: 'Oct 2022 – Sep 2024',
        grade: '110/110 with honours',
        url: 'https://www.unisa.it/',
        projectId: 'cardefender',
        highlights: [
          'Thesis on AI & Mixed Reality UX evaluation; Marte Media Lab research scholarship (4/4 GPA) with core focus on Agile/Scrum, usability engineering, and distributed systems.',
        ],
      },
      {
        school: 'University of Salerno',
        degree: "Bachelor's Degree (L-31) in Computer Science",
        period: 'Sep 2019 – Sep 2022',
        grade: '110/110 with honours',
        url: 'https://www.unisa.it/',
        projectId: 'darkpattern-thesis',
        highlights: [
          'Thesis combining web scraping, NLP semantic extraction, and ML classifiers to detect Dark Patterns in user behavior.',
        ],
      },
    ],
    publications: [
      {
        title: 'cARdefender',
        venue: 'IEEE ISMAR',
        year: '2025',
        url: 'https://ieeexplore.ieee.org/abstract/document/11236242',
        projectId: 'cardefender',
      },
      {
        title: 'BotanicAR',
        venue: 'IEEE VR',
        year: '2024',
        url: 'https://ieeexplore.ieee.org/abstract/document/10536455',
        projectId: 'botanic-ar',
      },
      { title: 'HCAI Frameworks in Mixed Reality', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Presence Measures in VR', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Multimodal Conversational Interface for CSCW', venue: 'ECSCW', year: '2024' },
      { title: 'Contextualized Experiential Language Learning', venue: 'CHItaly', year: '2023' },
      { title: 'Collaborative VR Safety Training', venue: 'AIxLS / CEUR-WS', year: '2023' },
      { title: 'MetaCUX: Collaboration in the Metaverse', venue: 'IFIP INTERACT', year: '2023', projectId: 'muxi' },
    ],
    awards: [
      {
        title: 'Best Poster Award — cARdefender',
        by: 'IEEE ISMAR 2025 (Daejeon, South Korea)',
        date: 'Oct 2025',
        url: 'https://ieeexplore.ieee.org/abstract/document/11236242',
        summary:
          'Recognized for in-vehicle Mixed Reality tracking and motion-sickness mitigation research initiated in Glasgow and completed in Salerno.',
      },
      {
        title: '1st Prize Technical Jury & Young Jury Prize — App Challenge 2023',
        by: 'University of Salerno & Engineering Group (Metaverse Lab)',
        date: 'Feb 2023',
        url: 'https://www.key4biz.it/app-challenge-2023-due-premi-al-team-di-studenti-guidati-da-engineering-con-la-app-metaclass/435623/',
        summary:
          'Won 2 of 3 prizes with MetaClass, a multi-user Digital Twin VR workspace built in Unity.',
      },
    ],
    skills: [
      {
        label: 'AI & Data Pipelines',
        items: ['Python', 'LLMs / Gemini API', 'LangGraph', 'Langfuse', 'Ollama', 'AI Agents', 'Computer Vision (YOLO)', 'NLP', 'OCR', 'Web Scraping'],
      },
      {
        label: 'Frontend & Mobile',
        items: ['TypeScript', 'React', 'Flutter', 'Dart', 'Riverpod', 'Jotai', 'Zustand', 'Tailwind CSS', 'Figma', 'Unity (AR/VR)', 'C#', 'HCI / UX'],
      },
      {
        label: 'Backend & Databases',
        items: ['Node.js', 'NestJS', 'Fastify', 'Flask', 'Express', 'PostgreSQL', 'MySQL', 'SQLite', 'Prisma', 'Socket.IO / WebSocket', 'OpenAPI', 'Firebase'],
      },
      {
        label: 'DevOps, Integrations & Delivery',
        items: ['Docker', 'Puppeteer', 'GitHub Actions', 'CI/CD', 'Git / GitHub', 'Agile / Scrum', 'Jira', 'WhatsApp & Telegram APIs'],
      },
    ],
    languages: [
      { name: 'Italian', level: 'Native' },
      { name: 'English', level: 'Fluent (C1/C2)' },
    ],
    logistics: [
      'EU work authorization (Italian citizen, no EU visa required)',
      'UK visa sponsorship required',
      'Open to relocation',
      'Preferred work modes: Remote or Hybrid',
    ],
    beyondWork: [
      {
        title: 'Volleyball',
        text: 'Plays competitively in league championships as a middle blocker.', // TODO contenuti: team, division, years
      },
      {
        title: 'Erasmus+ International Leadership',
        text: 'Participated in 10+ Erasmus+ projects across Europe, serving as Team Manager for Italian national teams alongside 300+ European youth workers.',
      },
      {
        title: 'Board Games',
        text: 'Enthusiast of strategy and cooperative board games.',
      },
    ],
  },
};
