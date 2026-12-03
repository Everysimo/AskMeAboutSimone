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
  highlights: string[];
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  url?: string;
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
        company: 'Commigo SRL',
        role: 'Co-Founder & Forward Deployed Engineer',
        period: 'Ago 2024 – Giu 2026',
        place: 'Fisciano (SA), Italia',
        url: 'https://www.commigo.it',
        highlights: [
          'Co-fondata la startup SaaS B2B per eventi dal vivo, guidando discovery e delivery su 10+ clienti enterprise (€30.000+ di ricavi).',
          'Progettata l’infrastruttura WebSocket real-time su Node.js, React e Docker (99,9% uptime, 30+ utenti simultanei per sessione).',
          'Analizzata la telemetria su 15+ eventi (500+ utenti attivi), lanciando un accesso guest zero-install che ha ridotto del 40% i tempi di onboarding.',
        ],
      },
      {
        company: 'Hapgree SRL',
        role: 'Product & Mobile Engineer Consultant',
        period: 'Nov 2024 – Feb 2026',
        place: 'Italia',
        projectIds: ['hapgree'],
        highlights: [
          'Progettati oltre 100 flussi UI/UX web e mobile per rendere intuitivo il calcolo dell’impronta CO2.',
          'Guidato il rilascio di 3 pipeline automatiche di ingestion (OCR su dispositivo, parsing AI scontrini, telemetria in background), riducendo del 65% errori e inserimenti manuali.',
        ],
      },
      {
        company: 'Università di Salerno',
        role: 'Research Assistant (AI & HCI)',
        period: 'Lug 2023 – Nov 2025',
        place: 'Fisciano (SA), Italia',
        url: 'https://www.unisa.it/',
        projectIds: ['cardefender', 'botanic-ar'],
        highlights: [
          'Sviluppate pipeline automatiche di raccolta ed etichettatura dati con modelli di Computer Vision (-40% tempo di training).',
          'Co-autore di oltre 10 pubblicazioni peer-reviewed su sistemi interattivi e HCI (conferenze internazionali A*, 2 premi Best Paper/Poster).',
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
        highlights: [
          'Tesi su sviluppo e valutazione UX di applicazioni AI e Mixed Reality; focus su Agile/Scrum, Usabilità e Sistemi Distribuiti.',
        ],
      },
      {
        school: 'University of Glasgow (HCI Lab)',
        degree: 'Tirocinio di ricerca / Scambio internazionale',
        period: 'Mar 2024 – Lug 2024',
        url: 'https://www.gla.ac.uk/',
        highlights: [
          'Avviato il progetto in-vehicle Mixed Reality cARdefender con il Prof. Stephen Brewster (Best Poster a IEEE ISMAR 2025).',
        ],
      },
      {
        school: 'Università degli Studi di Salerno',
        degree: 'Laurea Triennale (L-31) in Informatica',
        period: 'Set 2019 – Set 2022',
        grade: '110/110 e lode',
        url: 'https://www.unisa.it/',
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
      },
      {
        title: 'BotanicAR',
        venue: 'IEEE VR',
        year: '2024',
        url: 'https://ieeexplore.ieee.org/abstract/document/10536455',
      },
      { title: 'HCAI Frameworks in Mixed Reality', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Presence Measures in VR', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Multimodal Conversational Interface for CSCW', venue: 'ECSCW', year: '2024' },
      { title: 'Contextualized Experiential Language Learning', venue: 'CHItaly', year: '2023' },
      { title: 'Collaborative VR Safety Training', venue: 'AIxLS / CEUR-WS', year: '2023' },
      { title: 'MetaCUX: Collaboration in the Metaverse', venue: 'IFIP INTERACT', year: '2023' },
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
        items: ['Python', 'LLMs', 'AI Agents', 'Computer Vision (YOLO)', 'NLP', 'OCR', 'Web Scraping'],
      },
      {
        label: 'Full-Stack & Mobile',
        items: ['TypeScript', 'React', 'Node.js', 'Express', 'Flutter', 'C#', 'Unity (AR/VR)', 'Distributed Systems', 'HCI / UX'],
      },
      {
        label: 'DevOps & Delivery',
        items: ['Docker', 'SQL', 'REST APIs', 'Puppeteer', 'Git / GitHub', 'CI/CD', 'B2B Solutions Delivery'],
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
        company: 'Commigo SRL',
        role: 'Co-Founder & Forward Deployed Engineer',
        period: 'Aug 2024 – Jun 2026',
        place: 'Fisciano (SA), Italy',
        url: 'https://www.commigo.it',
        highlights: [
          'Co-founded the B2B event-tech SaaS startup and led product discovery across 10+ enterprise clients (€30,000+ commercial revenue).',
          'Architected real-time WebSocket infrastructure on Node.js, React, and Docker sustaining 99.9% uptime with 30+ concurrent users per session.',
          'Analyzed telemetry across 15+ live events (500+ active users) and shipped a zero-install guest join flow cutting onboarding time by 40%.',
        ],
      },
      {
        company: 'Hapgree SRL',
        role: 'Product & Mobile Engineer Consultant',
        period: 'Nov 2024 – Feb 2026',
        place: 'Italy',
        projectIds: ['hapgree'],
        highlights: [
          'Engineered 100+ web and mobile UI/UX workflows turning regulatory carbon accounting into clear user journeys.',
          'Delivered 3 automated data ingestion features (on-device OCR, AI receipt parsing, background telemetry), cutting manual errors by 65%.',
        ],
      },
      {
        company: 'University of Salerno',
        role: 'Research Assistant (AI & HCI)',
        period: 'Jul 2023 – Nov 2025',
        place: 'Fisciano (SA), Italy',
        url: 'https://www.unisa.it/',
        projectIds: ['cardefender', 'botanic-ar'],
        highlights: [
          'Built automated computer-vision data collection and labeling pipelines accelerating model training cycles by 40%.',
          'Co-authored 10+ peer-reviewed HCI publications presented at A* international conferences (2 Best Paper/Poster awards).',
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
        highlights: [
          'Thesis on AI & Mixed Reality UX evaluation; core focus on Agile/Scrum, usability engineering, and distributed systems.',
        ],
      },
      {
        school: 'University of Glasgow (HCI Lab)',
        degree: 'Research Traineeship / Exchange',
        period: 'Mar 2024 – Jul 2024',
        url: 'https://www.gla.ac.uk/',
        highlights: [
          'Initiated the in-vehicle Mixed Reality system cARdefender with Prof. Stephen Brewster (Best Poster at IEEE ISMAR 2025).',
        ],
      },
      {
        school: 'University of Salerno',
        degree: "Bachelor's Degree (L-31) in Computer Science",
        period: 'Sep 2019 – Sep 2022',
        grade: '110/110 with honours',
        url: 'https://www.unisa.it/',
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
      },
      {
        title: 'BotanicAR',
        venue: 'IEEE VR',
        year: '2024',
        url: 'https://ieeexplore.ieee.org/abstract/document/10536455',
      },
      { title: 'HCAI Frameworks in Mixed Reality', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Presence Measures in VR', venue: 'IEEE MetroXRAINE', year: '2024' },
      { title: 'Multimodal Conversational Interface for CSCW', venue: 'ECSCW', year: '2024' },
      { title: 'Contextualized Experiential Language Learning', venue: 'CHItaly', year: '2023' },
      { title: 'Collaborative VR Safety Training', venue: 'AIxLS / CEUR-WS', year: '2023' },
      { title: 'MetaCUX: Collaboration in the Metaverse', venue: 'IFIP INTERACT', year: '2023' },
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
        items: ['Python', 'LLMs', 'AI Agents', 'Computer Vision (YOLO)', 'NLP', 'OCR', 'Web Scraping'],
      },
      {
        label: 'Full-Stack & Mobile',
        items: ['TypeScript', 'React', 'Node.js', 'Express', 'Flutter', 'C#', 'Unity (AR/VR)', 'Distributed Systems', 'HCI / UX'],
      },
      {
        label: 'DevOps & Delivery',
        items: ['Docker', 'SQL', 'REST APIs', 'Puppeteer', 'Git / GitHub', 'CI/CD', 'B2B Solutions Delivery'],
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
