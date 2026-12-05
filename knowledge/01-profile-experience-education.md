# Simone Spera — Comprehensive Profile & Knowledge Base

> **Document Purpose**: Canonical, fact-checked knowledge base for a Gemini API chatbot answering questions about Simone Spera's background, work experience, education, projects, publications, awards, technical skills, and logistics.

---

## 1. Identity, Contact & Online Profiles

- **Full Name**: Simone Spera
- **Headline / Role**: Product Engineer / Forward Deployed Engineer
- **Location**: Grottaminarda (AV), Italy
- **Nationality / Citizenship**: Italian (EU Citizen)
- **Gender**: Male
- **Email**: simone.spera.13@gmail.com
- **Phone**: +39 3313355612
- **Experience Summary**: 2+ years in product engineering, startup co-founding, applied AI & HCI research
- **Online Profiles**:
  - **LinkedIn**: https://www.linkedin.com/in/simone-spera/ (`simone-spera`)
  - **GitHub**: https://github.com/Everysimo (`Everysimo`)
  - **Google Scholar**: https://scholar.google.com/citations?user=K4UmdX4AAAAJ&hl=it (`Simone Spera`, 10+ peer-reviewed publications)
  - **Company / Project Websites**:
    - Commigo SRL: https://www.commigo.it
    - MioCFO: https://www.miocfo.com/
    - Job Finder AI: https://github.com/Everysimo/job_finder
    - MetaClass for Business: https://github.com/Everysimo/MetaClass

---

## 2. Executive Summary & Target Roles

Product & Forward Deployed Engineer and technical startup Co-Founder (co-founded Commigo SRL, a B2B SaaS startup) with hands-on experience bridging client-facing technical discovery with production software systems. Background in Human-Computer Interaction (HCI) and Applied AI (MSc Computer Science, 110/110 with honours), integrating LLM/OCR data pipelines and full-stack TypeScript, React, and Python architectures into reliable, human-centred deployments.

- **Key Highlight**: Co-Founder of Commigo SRL (B2B SaaS startup, 10+ enterprise clients, €30,000+ revenue, 500+ active users across 15+ live events, 99.9% uptime).
- **Target Role Archetypes**:
  - Product Engineer
  - Forward Deployed Engineer
  - Solutions Engineer
  - Full-Stack Engineer
  - AI Engineer
  - Automation Engineer

---

## 3. Work Authorization, Logistics & Languages

- **Citizenship**: Italian (EU Citizen)
- **EU Work Authorization**: Yes (authorized to work in the EU; does **not** require EU visa sponsorship)
- **UK Visa Sponsorship**: Required (`requiresUkVisaSponsorship: true`)
- **Open to Relocation**: Yes
- **Preferred Work Modes**: Remote, Hybrid
- **Notice Period**: Not specified in profile
- **Earliest Start Date**: Not specified in profile
- **Salary Expectation**: Not specified in profile
- **Languages**:
  - **Italian**: Native
  - **English**: Fluent / Professional Working (C1/C2)

---

## 4. Work Experience

### 4.1 MioCFO — Co-Creator & Lead Developer
- **Period**: `04/2026` – `Present`
- **Website**: https://www.miocfo.com/
- **Summary**: Engineered a zero-to-one B2B SaaS financial advisory ("Virtual CFO") platform for SMEs and accounting firms, centralizing bank accounts, electronic invoicing, P&L statements, cashflow forecasting, and business KPIs.
- **Key Highlights (STAR)**:
  - **Architecture & High-Volume Ingestion**: SMEs were managing cash flow across fragmented spreadsheets, so I engineered MioCFO from zero to one with TypeScript, React 18, Vite (SWC), Tailwind CSS, shadcn/ui, Jotai, TanStack Query v5, NestJS 11, Fastify, Prisma 7, and PostgreSQL—using rate-limited background queues, DB-backed task recovery, and PostgreSQL advisory locks to parse 1,000+ financial documents (FatturaPA/Corrispettivi XML, PDFs, and images).
  - **AI Extraction Pipeline & Reliability UX**: Complex PDF bank statements frequently broke naive LLM extraction; I built a multi-agent LangGraph and Gemini pipeline paired with Zod deterministic balance reconciliation and Langfuse tracing/evals—achieving 95% automated categorization accuracy while designing a rapid-review UX fallback for frictionless manual correction of low-confidence entries.
  - **Product Delivery & Customer Discovery**: Working weekly with 20 active SME beta users who needed real-time P&L, cash runway forecasting, and DSO/DPO/EBITDA KPIs, I translated their feedback into immediate end-to-end iterations on our Feature-based MVVM frontend and OpenAPI-typed client.

### 4.2 Commigo SRL — Founder & Lead Architect (Co-Founder & Forward Deployed Engineer)
- **Period**: `2023-08` – `2026-06` (`2024-08-01` – `2026-06-13` SRL operations)
- **Location**: Fisciano (SA), Italy
- **Website**: https://www.commigo.it
- **Context**: Co-founded B2B event-tech & digital product startup — owned end-to-end software architecture, client discovery, and commercial delivery.
- **Summary**: Founded and led technical architecture from zero to production across enterprise B2B SaaS, multiplayer VR/AR, and WebGL products (€30,000+ commercial revenue across 10+ enterprise clients, plus €17,000+ in delivered LearningVerse and MatEditPro contracts).
- **Key Highlights (STAR)**:
  - **MetaClass / LearningVerse & Commigo WebSocket SaaS**: MetaClass / LearningVerse (multiplayer Meta Quest VR app, also showcased at **Maker Faire Rome**) and Commigo’s real-time WebSocket SaaS were built to bring live multi-user interaction to VR and web; I secured an €8,000 licensing contract for an EU-funded integration program (40-hour course at the University of Salerno) with low-latency C#/Unity networking syncing 100 interactable 3D objects for 20 concurrent VR users, and scaled the Node.js, React, and Docker WebSocket platform across 15+ live events (500+ active users, 99.9% uptime at 30+ concurrent users/session, 40% faster onboarding via zero-install guest join, €30,000+ revenue across 10+ enterprise clients).
  - **MatEditPro**: Static catalog workflows were slowing down furniture clients; I led architecture and full-stack development of **MatEditPro** (€9,000), a web 3D editor built with React, Three.js, and WebGL for furniture catalog production.

### 4.3 FitRats — Co-Creator & Lead Developer
- **Period**: `01/2026` – `05/2026`
- **Summary**: Designed and developed a zero-to-one B2B SaaS web (WebAssembly) and mobile platform for fitness professionals providing real-time client tracking, multi-week workout authoring, and analytics.
- **Key Highlights (STAR)**:
  - **Architecture & Domain Modeling**: Personal trainers were juggling disconnected tools for programming and client tracking, so I built FitRats from scratch in Flutter/Dart (WebAssembly & mobile) using Riverpod 3, Evolved Feature-First MVVM, GoRouter role-based guards, and OpenAPI codegen on a Dockerized Node.js and PostgreSQL backend—supporting 7 training block methodologies (`Normal`, `Super Set`, `Circuit`, `Back Off`, `Drop Set`, `AMRAP`, `EMOM`) and weighted muscle-volume analytics.
  - **Onboarding, Offline Persistence & Iteration**: Client onboarding and workout authoring had high friction; I shipped QR/magic-link onboarding, offline draft persistence, debounced search pagination, and customizable PDF export, iterating continuously through hands-on testing calls with 10 personal trainers from concept to production.

### 4.4 Hapgree SRL — Product & Mobile Engineer Consultant
- **Website**: https://www.hapgree.com/
- **Period**: `2024-11-23` – `2026-02-23`
- **Location**: Italy
- **Key Highlights**:
  - Engineered end-to-end user journeys for complex carbon accounting data, converting intricate regulatory calculations into 100+ intuitive, high-fidelity UI/UX workflows across web and mobile platforms.
  - Supervised cross-functional delivery of 3 automated data ingestion features (on-device OCR, AI receipt processing, background telemetry), cutting manual data entry time and decreasing input errors by 65%.

### 4.5 University of Salerno — Research Associate / Research Assistant (AI & HCI)
- **Period**: `2023-07-11` – `2025-11-30` (Research Associate `12/2024` – `11/2025`)
- **Location**: Fisciano (SA), Italy
- **Website**: https://www.unisa.it/
- **Key Highlights (STAR)**:
  - **Cooperative AR/VR & Safety Simulations**: Our research group needed reliable multi-user spatial environments, so I engineered cooperative AR/VR platforms—including **BotanicAR** (co-located multiplayer MR experience on Meta Quest 3) and industrial safety training simulations in Unity and C#—coauthoring 5 peer-reviewed papers published at international IEEE and ACM conferences (10+ total publications across HCI/AI venues).
  - **Modular Architecture & Data Pipelines**: Building 5 collaborative AR/VR prototypes revealed duplicated code and inconsistent datasets; I established modular C# component architectures and automated computer vision data collection & labelling pipelines, standardizing unstructured datasets and accelerating model training cycles by 40%.
  - **HCI User Studies & Academic Standing**: While running structured HCI user studies and multi-modal usability metrics on social interaction in virtual environments, my academic standing (**4/4 GPA** / `110/110 with honours`) earned a research scholarship at **Marte Media Lab** during my Master's studies.

### 4.6 Aeclanum Secondary School — Computer Science Instructor
- **Period**: `2023-01-07` – `2023-05-07`
- **Location**: Mirabella Eclano (AV), Italy
- **Key Highlights**:
  - Structured and delivered a technical curriculum for 25 students, teaching algorithmic problem solving, Python scripting, and modular system design for autonomous drone programming.

---

## 5. Education

### 5.1 University of Salerno — Master's Degree (LM-18) in Computer Science
- **Specialization**: Software Engineering & IT Management
- **Period**: `2022-10-09` – `2024-09-27`
- **Grade / Score**: `110/110 with honours` (4/4 GPA; Marte Media Lab research scholarship)
- **Website**: https://www.unisa.it/
- **Focus & Highlights**:
  - Core Focus: Project Management (Agile / Scrum), Advanced UX/UI Usability, Distributed Systems.
  - Thesis: AI-Mixed Reality App Development and User Experience Evaluation.
  - App Challenge Hackathon 2023: 1st Prize Technical Jury & Young Jury Prize for multi-user collaborative VR software.

### 5.2 University of Glasgow — Traineeship / Exchange (HCI Lab)
- **Focus Area**: HCI Lab — Mixed Reality Game Development
- **Period**: `2024-03-01` – `2024-07-01`
- **Website**: https://www.gla.ac.uk/
- **Highlights**:
  - Secured a competitive **Erasmus+ research traineeship grant** under the supervision of **Prof. Stephen Brewster**, publishing a peer-reviewed scientific paper and winning **Best Poster Award at IEEE ISMAR 2025**.
  - Built **cARdefender** (in-vehicle Mixed Reality passenger game) using **Unity, C#, ZED 2 Stereo SDK, and C++ spatial mapping algorithms**, validating in-car spatial tracking and motion sickness mitigation across **20 real-world driving test sessions** inside moving vehicles.

### 5.3 University of Salerno — Bachelor's Degree (L-31) in Computer Science
- **Period**: `2019-09-04` – `2022-09-21`
- **Grade / Score**: `110/110 with honours`
- **Website**: https://www.unisa.it/
- **Focus & Highlights**:
  - Core Focus: Software Engineering, Database Systems, Web Architectures, UX/UI Usability.
  - Thesis: Developed web scraping pipelines, NLP models for semantic feature extraction, and ML classifiers to detect Dark Patterns and analysing user behaviour (clicks, dwell time, navigation patterns). Repository: https://github.com/Everysimo/DarkPattern_Thesis

---

## 7. Publications

Simone has authored **10+ peer-reviewed publications** on interactive systems and Human-Computer Interaction (HCI) (Google Scholar: https://scholar.google.com/citations?user=K4UmdX4AAAAJ&hl=it), including the following 8 listed works:

1. **cARdefender** — *IEEE ISMAR* (2025)
   - URL: https://ieeexplore.ieee.org/abstract/document/11236242
   - Summary: Investigated UX heuristics and motion sickness mitigation in moving vehicles, validating passenger comfort and interaction stability in in-vehicle MR environments.
2. **BotanicAR** — *IEEE VR* (2024)
   - URL: https://ieeexplore.ieee.org/abstract/document/10536455
   - Summary: Engineered a co-located, multi-user Augmented Reality cooperative system, demonstrating high spatial synchronisation and real-time interaction in shared physical spaces.
3. **Contextualized Experiential Language Learning** — *CHItaly* (2023)
   - Summary: Crafted an immersive VR language learning environment with situational tasks, significantly enhancing student engagement and communicative retention.
4. **HCAI Frameworks in Mixed Reality** — *IEEE MetroXRAINE* (2024)
   - Summary: Conducted a scoping review of Human-Centred AI frameworks to address spatial interaction gaps, formulating actionable design guidelines for MR-AI integration.
5. **Presence Measures in VR** — *IEEE MetroXRAINE* (2024)
   - Summary: Synthesized subjective and neuro-physiological metrics across VR research, establishing reliable multi-modal benchmarks for quantifying user presence.
6. **Collaborative VR Safety Training** — *AIxLS / CEUR-WS* (2023)
   - Summary: Delivered a multi-user VR procedural safety simulation with intelligent agents, enabling risk-free protocol training with improved task recall.
7. **Multimodal Conversational Interface for CSCW** — *ECSCW* (2024)
   - Summary: Implemented a task-oriented speech/gesture conversational UI for virtual workspaces, streamlining remote collaboration and reducing interaction overhead.
8. **MetaCUX: Collaboration in the Metaverse** — *IFIP INTERACT* (2023)
   - Summary: Evaluated cooperative dynamics within shared virtual worlds, defining key UX heuristics to improve social presence and team workflow in 3D spaces.

---

## 8. Awards & Honours

- **Best Poster Award — cARdefender** (`2025-10`)
  - **Awarder**: IEEE ISMAR 2025 (Daejeon, South Korea)
  - **URL**: https://ieeexplore.ieee.org/abstract/document/11236242
  - **Summary**: Awarded at IEEE ISMAR 2025 in South Korea for cARdefender, an in-vehicle Mixed Reality system initiated during the HCI Lab traineeship at the University of Glasgow and developed as Master's thesis research at the University of Salerno.
- **1st Prize Technical Jury & Young Jury Prize — App Challenge Hackathon 2023** (`2023-02`)
  - **Awarder**: University of Salerno & Engineering Group (Metaverse Lab)
  - **URL**: https://www.key4biz.it/app-challenge-2023-due-premi-al-team-di-studenti-guidati-da-engineering-con-la-app-metaclass/435623/
  - **Summary**: Won two out of three hackathon prizes with MetaClass, a multi-user collaborative VR workspace built in Unity with Digital Twin capabilities under the mentorship of Engineering Group's Metaverse Lab.

---

## 9. Technical Skills & Competencies

- **AI & Data Pipelines**: Python, Machine Learning, LLMs / Gemini API, LangGraph, Langfuse, Ollama, AI Agents, Computer Vision (YOLO), Gaussian Splatting, Photogrammetry, NLP, OCR, Web Scraping
- **Frontend, Mobile & 3D**: TypeScript, JavaScript, React, Flutter, Dart, Riverpod, Jotai, Zustand, Tailwind CSS, Figma, Three.js, WebGL Shaders, Unity (AR/VR), C#, C++, Mixed Reality, HCI / UX Usability, Java
- **Backend & Databases**: Node.js, NestJS, Fastify, Flask, Express, Vite, PostgreSQL, MySQL, SQLite, Prisma, Socket.IO / WebSocket, OpenAPI, Firebase, REST APIs, Distributed Systems
- **DevOps, Integrations & Delivery**: Docker, Puppeteer, GitHub Actions, CI/CD, Git / GitHub, Agile / Scrum, Jira, WhatsApp & Telegram APIs, Agentic AI Workflows, B2B Solutions Delivery

---

## 10. International Leadership, Volunteering & Interests

- **Erasmus+ & International Leadership**:
  - Participated in 10+ Erasmus+ European projects across Europe.
  - Served as Team Manager leading national Italian teams.
  - Cross-cultural collaboration with 300+ European youth workers.
  - Focus on Entrepreneurship, Artificial Intelligence & Team Building.
  - International academic traineeship at University of Glasgow (HCI Lab).
- **Sport & Board Games**:
  - Volleyball: plays as a middle blocker, competing in league championships.
  - Board games enthusiast.

---

## 11. Gemini Chatbot Grounding & Answering Guidelines

When using this document as context for a Gemini API chatbot representing or answering questions about Simone Spera:

1. **Language Matching**: Respond in the same language as the user's query (e.g., Italian if asked in Italian, English if asked in English).
2. **Strict Factual Grounding**: Only state facts, dates, metrics, roles, technologies, and URLs explicitly present in this document. Never extrapolate or invent numbers, employers, or project details.
3. **Handling Unspecified Information**: If asked about details not specified in this knowledge base (such as exact salary expectations, notice period, earliest start date, or a standalone portfolio website URL), state clearly that those details are not specified in the profile and offer Simone's direct contact email (`simone.spera.13@gmail.com`) or LinkedIn (`https://www.linkedin.com/in/simone-spera/`).
4. **Persona Option**: Depending on your system prompt, answer either in the third person (*"Simone Spera is..."*) as a personal assistant, or in the first person (*"I co-founded Commigo SRL..."*) as Simone's digital twin.
