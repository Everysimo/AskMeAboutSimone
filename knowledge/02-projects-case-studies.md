## 6. Projects & Technical Case Studies (STAR Deep-Dives)

> **Additional Full-Product Deep-Dives with Screenshots & Videos**: Simone's project portfolio in this Knowledge Base also includes dedicated project documents for **MioCFO** (`projects/miocfo.md`), **FitRats** (`projects/fitrats.md`), **GroomingPro** (`projects/groomingpro.md`), **Hapgree** (`projects/hapgree.md`), **MatEditPro** (`projects/mateditpro.md`), and **3D Hotel Scan** (`projects/3d-hotel-scan.md`).

### 6.1 Job Finder AI — End-to-End Job Search & Application Automation Platform
- **Period**: `2026-10-01` – `2026-12-01`
- **Role**: Creator & Full-Stack AI Engineer
- **URL**: https://github.com/Everysimo/job_finder
- **Summary**: Built a full-stack automation platform (TypeScript, Node.js, React, SQLite, Docker) integrating 170+ ATS/job sources, a structured STAR knowledge base with deterministic fact-checking, hybrid local/cloud LLM routing (Ollama, llama.cpp, Gemini), Puppeteer ATS form autofill, and Gmail status sync; drove 100+ tailored applications and 10 interviews in 2 months.
- **Context**: Running a targeted European software engineering job search across dozens of companies and ATS platforms required hours of repetitive manual work every week, from checking career boards and adapting CVs to filling long application forms and tracking email responses.
- **Problem**: Needed a reliable, privacy-aware automation platform capable of aggregating and ranking European job postings, tailoring grounded CVs and cover letters without LLM hallucinations, pre-filling multi-step ATS forms safely across iframes, and automatically syncing application statuses from incoming recruiter emails.
- **Actions**:
  - Built a structured candidate knowledge base (JSON and Markdown) storing profile facts, STAR case studies, and verified metrics, paired with a relevance scoring engine and deterministic fact-checker that blocks ungrounded claims or invented metrics during CV and cover letter generation.
  - Integrated 170+ European public ATS APIs (Greenhouse, Lever, Ashby, Recruitee, Personio, Workable, Teamtailor, SmartRecruiters) and job board scrapers into a scheduled ingestion pipeline that normalizes, deduplicates, extracts tech stack, language, and visa requirements, and scores role affinity.
  - Architected a hybrid LLM orchestration layer routing tasks across local models (Ollama and llama.cpp) and cloud APIs (Gemini) with automatic fallback, SQLite response caching, quota tracking, and a data-transfer privacy toggle.
  - Engineered a Puppeteer live-browser autofill engine (local Chrome, CDP, and containerized noVNC) that scrapes ATS forms, generates tailored answers from the knowledge base, uploads tailored one-page PDFs, verifies filled fields across iframes, and pauses safely before submission for CAPTCHAs, logins, or final human review.
  - Implemented Gmail synchronization via IMAP and OAuth monitoring 20+ ATS domains to classify confirmation, interview, rejection, and offer emails, match them via company aliases, and automatically update application pipeline statuses.
- **Results & Verified Metrics**:
  - Sent 100+ tailored job applications over 2 months of live production use.
  - Converted those applications into 10 interviews (~10% interview conversion rate).
  - Automated multi-source job discovery across 170+ ATS boards and job sources and synchronized recruiter email updates across 20+ ATS domains.
  - Eliminated manual copy-paste bottlenecks across CV tailoring, ATS form filling, and pipeline status tracking while keeping generated documents grounded in verified facts.
- **Skills Used**: TypeScript, Node.js, React, Docker, SQL, REST API, LLM, AI Agents, Express, Vite, Puppeteer, Web Scraping.

### 6.2 MioCFO — AI-Powered Financial Intelligence & Cash-Flow Management Platform
- **Period**: `2026-04-01` – `Present`
- **Role**: Co-Creator & Lead Developer
- **URL**: https://www.miocfo.com/
- **Demo Video**: [MioCFO Demo Video](/media/projects/miocfo/mioCFO.mp4)
- **Summary**: Engineered a zero-to-one SME B2B financial advisory ("Virtual CFO") platform (TypeScript, React 18, Tailwind CSS, shadcn/ui, Jotai, TanStack Query v5, NestJS 11, Fastify, Prisma 7, PostgreSQL) integrating banking feeds, FatturaPA/Corrispettivi XML, and AI invoice/statement parsing to deliver real-time cashflow monitoring, P&L, KPIs, and runway forecasting.
- **Context**: MioCFO is an AI financial intelligence and cash-flow management platform built for SMEs and their accountants. Small and medium businesses typically lack real-time financial visibility — managing cash flow reactively via spreadsheets and delayed bank exports rather than live, predictive data.
- **Problem**: The platform needed to ingest 1,000+ heterogeneous financial documents (FatturaPA/Corrispettivi XML, PDF bank statements, bulk images) without race conditions or LLM rate-limit failures, achieve high categorization accuracy despite noisy OCR/PDF inputs, and surface actionable intelligence (cash runway, P&L, DSO/DPO/EBITDA KPIs) to non-technical finance users.
- **Actions**:
  - **Contract-First Full-Stack Architecture**: Built `MioCfoFrontend` (Feature-based MVVM, React 18, Vite, Jotai, OpenAPI-typed client) and `MioCfoBackend` (modular NestJS 11 + Fastify monolith, Prisma 7, PostgreSQL) connected via a shared OpenAPI contract with 3-role RBAC.
  - **Resilient Async Ingestion Pipeline**: Configured rate-limited LLM background queues, DB-backed task tracking with startup orphan recovery, PostgreSQL advisory locks, and scheduled cron jobs.
  - **Multimodal AI & Deterministic Reconciliation**: Built a multi-agent LangGraph pipeline for PDF and Italian FatturaPA/Corrispettivi XML documents, pairing Gemini structured outputs with Zod schema validation and mathematical balance reconciliation, traced and evaluated with Langfuse—alongside a rapid-review UX fallback for low-confidence entries.
  - **Iterative Beta Delivery**: Conducted weekly direct user interviews with 20 active SME beta users to ship real-time cash flow monitoring, P&L, predictive runway forecasting, and automated executive reporting.
- **Results & Verified Metrics**:
  - Parsed **1,000+ financial documents** reliably in production via background task queues and advisory locks.
  - Achieved **95% automated categorization accuracy** on cash flows using Gemini APIs + LangGraph + deterministic reconciliation, with frictionless manual fallback.
  - Delivered end-to-end real-time financial insights for **20 active SME beta users**, shifting finance teams from reactive spreadsheets to predictive cash management.
- **Skills Used**: TypeScript, React, Tailwind CSS, NestJS, Fastify, Prisma, PostgreSQL, Gemini API, LangGraph, Langfuse, OpenAPI, Zod.

### 6.3 Commigo — Real-Time Telemetry & Streamlined Onboarding under High Concurrency
- **Period**: `2024` – `2026`
- **Organization**: Commigo SRL
- **Role**: Co-Founder & Forward Deployed Product Engineer
- **URL**: https://www.commigo.it
- **Context**: Co-founded Commigo SRL, a B2B SaaS startup built from scratch to provide real-time interactive attendee engagement for enterprise clients during live exhibitions and corporate events.
- **Problem**: Clients initially requested an extensive suite of custom features because attendees were dropping off. Investigating system logs revealed the real bottleneck: complex registration and sign-up flows caused onboarding friction, and sudden traffic spikes when an entire room joined simultaneously caused latency.
- **Actions**:
  - **MetaClass / LearningVerse & Commigo WebSocket SaaS**: Owned product strategy, client discovery across 10+ enterprise B2B clients, and full-stack delivery on Node.js, React, and Docker—shipping a zero-install guest join flow with real-time WebSocket state sync after analyzing live telemetry. Also commercialized **LearningVerse** (multiplayer VR language learning app for Meta Quest, showcased at **Maker Faire Rome**) with an **€8,000 licensing contract** for a **40-hour course** at the University of Salerno, engineering low-latency C# networking pipelines in Unity syncing **100 interactable 3D objects** for **20 concurrent VR users**.
  - **MatEditPro**: Led technical architecture and development of **MatEditPro** (€9,000 web 3D furniture catalog editor built with React, Three.js, and WebGL).
- **Results & Verified Metrics**:
  - 10+ enterprise B2B clients; €30,000+ Commigo SaaS commercial revenue plus €17,000 in delivered contracts (LearningVerse €8,000, MatEditPro €9,000).
  - Deployed across 15+ live events with 500+ active users; maintained 99.9% uptime during peak concurrency (30+ concurrent users per session) and cut onboarding time by 40%.
- **Skills Used**: React, Node.js, Docker, Unity, C#, Three.js, WebGL.

### 6.4 Hapgree — Multi-Tiered Data Ingestion, Receipt OCR & AI Fallback
- **Organization**: Hapgree SRL
- **Role**: Product & Mobile Engineer Consultant
- **URL**: https://www.hapgree.com/
- **Context**: At Hapgree, the core product required users to log their daily purchases to calculate their personal CO2 footprint.
- **Problem**: Initial implementation relied on scanning individual grocery barcodes via the external OpenFoodFacts database, causing three roadblocks: database coverage gaps (missing local brands/supermarket items), severe UX friction (tedious item-by-item scanning), and escalating API costs & latency.
- **Actions**:
  - **Full-Receipt OCR & Line-by-Line AI Parsing**: Replaced single-item barcode scanning with a single receipt photo; OCR extracts all text and an AI model parses each line item, quantity, and maps it to a CO2 footprint.
  - **3-Tiered Caching & Fallback Middleware Architecture**:
    - *Tier 1 (Local Middleware Cache)*: Check the internal database first for any product previously scanned, requested, or AI-generated.
    - *Tier 2 (OpenFoodFacts API)*: Query OpenFoodFacts if not in cache.
    - *Tier 3 (AI Fallback)*: Estimate carbon impact via AI model from product description and quantity if OpenFoodFacts lacks a match, then cache the result for all future users.
- **Results & Verified Metrics**:
  - Eliminated friction (full grocery basket logged with a single photo in seconds).
  - Lowered external API request costs and latency through middleware caching.
  - Decreased manual input errors and data gaps by 65%.
- **Skills Used**: OCR.

### 6.5 cARdefender — Real-Time Computer Vision & In-Vehicle Mixed Reality System
- **Period**: `2024-03-01` – `2024-08-27` (Research & Publication `2024` – `2025`)
- **Organization**: University of Glasgow & University of Salerno
- **Role**: Lead HCI & Mixed Reality Researcher
- **Links**:
  - GitHub: https://github.com/Everysimo/cARdefender
  - Demo Video (YouTube): https://www.youtube.com/watch?v=6SNgpwjNY0M
  - Demo Video (MP4): [cARdefender Demo Video](/media/projects/cARdefender/cARdefender_Demo.mp4)
  - IEEE Paper: https://ieeexplore.ieee.org/abstract/document/11236242
- **Summary**: Spearheaded UX research and system engineering for real-time object tracking in high-speed mobile environments, awarded Best Poster at IEEE ISMAR 2025.
- **Context**: Initiated during an international research traineeship at the University of Glasgow HCI Lab with Prof. Stephen Brewster and expanded as Master's thesis research in Computer Science at the University of Salerno, culminating in publication and recognition at IEEE ISMAR 2025 in Daejeon, South Korea.
- **Problem**: In-vehicle Mixed Reality experiences suffer from tracking drift during vehicle acceleration and turns, alongside severe passenger motion sickness caused by visual-vestibular mismatch in moving cars.
- **Actions**:
  - Engineered **cARdefender**, a real-time in-vehicle Mixed Reality passenger game in **Unity, C#, ZED 2 Stereo SDK, and C++ spatial mapping algorithms**, coupling computer vision object tracking with vehicle-motion-aware spatial anchoring.
  - Designed UX heuristics and visual comfort mitigations tailored for high-speed passenger environments, validating in-car spatial tracking across **20 real-world driving test sessions** inside moving vehicles in Glasgow and Salerno.
  - Secured a competitive **Erasmus+ research traineeship grant** under **Prof. Stephen Brewster**, authored the peer-reviewed research paper, and presented the work internationally at **IEEE ISMAR 2025** in Daejeon, South Korea.
- **Results & Verified Metrics**:
  - **Best Poster Award** at **IEEE ISMAR 2025** in Daejeon, South Korea.
  - Validated in-car spatial tracking, passenger comfort, motion sickness mitigation, and interaction stability across **20 real-world driving test sessions** inside moving vehicles.
  - Published in IEEE ISMAR 2025 proceedings; contributed to Master's Degree in Computer Science (`110/110 with honours`).
- **Skills Used**: Unity (AR/VR), C#, C++, ZED 2 Stereo SDK, Computer Vision (YOLO), HCI / UX Usability, Mixed Reality.

### 6.6 Botanic AR — Multi-User Collaborative Spatial System
- **Period**: `2023-12-01` – `2024-03-16`
- **Organization**: University of Salerno
- **Role**: Lead AR/MR Developer & Researcher
- **Links**:
  - Demo Video: https://www.youtube.com/watch?v=5CqmI_l-LuI
  - IEEE Paper: https://ieeexplore.ieee.org/abstract/document/10536455
- **Summary**: Engineered a low-latency co-located multiplayer cooperative AR game in Unity for Meta Quest 3, enabling real-time spatial synchronization of virtual objects in a shared physical environment, demonstrated live and published at IEEE VR 2024.
- **Context**: Co-located Mixed Reality experiences allow multiple users in the same room to interact with shared virtual entities, requiring tight spatial alignment and low-latency state sync to preserve immersion during fast-paced cooperative gameplay.
- **Problem**: Needed a reliable co-located spatial synchronization architecture on Meta Quest 3 capable of keeping shared virtual objects, player actions, and boss-enemy states consistent across multiple headsets in the same physical environment without noticeable drift or lag.
- **Actions**:
  - Engineered **BotanicAR** in **Unity** and **C#** for **Meta Quest 3**, implementing shared physical-space spatial anchoring and low-latency multiplayer state synchronization so co-located players could cooperatively fight a giant carnivorous plant.
  - Integrated modular C# networking and interaction components reused across subsequent AR/VR research prototypes, and conducted user studies evaluating cooperative usability and social presence.
- **Results & Verified Metrics**:
  - Published a peer-reviewed paper and demonstrated **BotanicAR** live at **IEEE VR 2024** (`https://ieeexplore.ieee.org/abstract/document/10536455`).
  - Achieved real-time, drift-free co-located spatial synchronization across multiple Meta Quest 3 headsets in a shared physical space.
- **Skills Used**: Unity (AR/VR), C#, Meta Quest 3, Mixed Reality, Distributed Systems, HCI / UX Usability.

### 6.7 MetaClass for Business — Agile Project Management & Enterprise Software Platform
- **Period**: `2023-10-01` – `2024-02-28`
- **Organization**: University of Salerno (Software Engineering & Software Project Management 2023/24)
- **Role**: Product Owner & Project Manager
- **URL**: https://github.com/Everysimo/MetaClass
- **Summary**: Led 6 software engineers as Product Owner and Project Manager under Agile/Scrum methodologies, structuring user stories, risk mitigation, and Jira sprint cadences whilst governing CI/CD automation.
- **Context & Problem**: Tasked with coordinating an engineering squad of 6 junior software engineers (undergraduate students) to deliver a modular, full-stack software platform under fixed sprint deadlines, balancing varying skill levels, ambiguous requirements, schedule risk, and integration bottlenecks.
- **Actions**:
  - **Scrum & Sprint Architecture**: Implemented Jira as the single source of truth, decomposing product goals into epics, detailed user stories with strict acceptance criteria, and 2-week sprint cycles with retrospectives.
  - **Proactive Risk & Time Management**: Built a risk management matrix tracking technical blockers, estimation variances, and time allocations.
  - **Automated CI/CD Quality Gates**: Configured GitHub Actions CI/CD workflows incorporating Checkstyle static analysis, automated testing suites, and mandatory pull request reviews before merge.
- **Results & Verified Metrics**:
  - Delivered 100% of planned sprint milestones and release candidates on schedule.
  - Maintained zero critical integration regressions across all pull requests through automated CI/CD quality gates.
  - Mentored 6 software engineers in professional Agile practices, Jira workflows, and collaborative Git version control.
- **Skills Used**: Git, CI/CD.

### 6.8 MetaClass / LearningVerse — Real-Time Collaborative Workspace Platform
- **Period**: `2022-10-28` – `2023-02-16`
- **Organization**: University of Salerno & Engineering Group (Metaverse Lab)
- **Role**: VR & Distributed Systems Engineer
- **Links**:
  - Demo Video: https://www.youtube.com/watch?v=zg96r_FWlZ4
  - Press Article (Key4biz): https://www.key4biz.it/app-challenge-2023-due-premi-al-team-di-studenti-guidati-da-engineering-con-la-app-metaclass/435623/
- **Summary**: Built a scalable multi-user virtual workspace supporting 30+ concurrent users with distributed state sync, winning 1st Prize Technical Jury & Young Jury Prize at the App Challenge Hackathon 2023.
- **Context & Problem**: Competed in the 9th edition of the App Challenge hackathon at the University of Salerno in a four-student MSc Computer Science team mentored by Engineering Group's Metaverse Lab, addressing lack of spatial presence and low-latency multi-user coordination in remote learning and corporate safety training.
- **Actions**:
  - Built MetaClass in Unity using Digital Twin principles to create a shared virtual campus divided into three collaborative zones: a lecture classroom, a social recreation area, and an interactive emergency fire-safety training stage.
  - Implemented distributed real-time state synchronisation supporting 30+ concurrent VR users with voice and spatial interaction.
  - Pitched and demonstrated the live multi-user VR platform before both the industry Technical Jury and the Young Jury.
- **Results & Verified Metrics**:
  - Won 2 of 3 competition awards: 1st Prize Technical Jury and Young Jury Prize at the App Challenge Hackathon 2023.
  - Featured in national tech press (Key4biz) together with Engineering Group's Metaverse Lab.
  - Sustained 30+ concurrent users in shared virtual sessions and laid the foundation for subsequent peer-reviewed VR research.
- **Skills Used**: Unity (AR/VR), C#, Distributed Systems, HCI / UX Usability.

### 6.9 Dark Pattern Detection — Bachelor's Thesis (ML & NLP)
- **Period**: `2022`
- **Organization**: University of Salerno (BSc Computer Science Thesis)
- **Role**: BSc Thesis Researcher
- **URL**: https://github.com/Everysimo/DarkPattern_Thesis
- **Summary**: To classify 15 web dark pattern types, built a Python NLP pipeline (TF-IDF, over-sampling, 5 models) validated via Stratified K-Fold, reaching 94.7% accuracy with LinearSVC and 6x faster fitting.

### 6.10 Muxi — VR Voice Assistant (BERT, NER & FastAPI for MetaCUX)
- **Period**: `2023`
- **Organization**: University of Salerno (MetaCUX / IFIP INTERACT 2023)
- **Role**: AI & VR Systems Engineer
- **Links**:
  - GitHub: https://github.com/Everysimo/Muxi_SE4AI
  - Demo Video: [Muxi Demo Video](/media/projects/muxi/Muxi_Demo.mp4)
- **Summary**: To streamline VR meetings (MetaCUX), built a voice assistant using BERT, NER, and FastAPI on a 900-phrase augmented dataset, achieving 95.5% intent precision and cutting task times by ~60%.

### 6.11 Travelty (IUM) — Community-Based Travel & Accessibility App
- **Period**: `2022`
- **Organization**: University of Salerno (Human-Computer Interaction / IUM)
- **Role**: UX/UI Designer & Mobile Developer
- **Links**:
  - GitHub: https://github.com/Everysimo/IUM-2022-travelty
  - Figma Community (used by 1.3k+ users): https://www.figma.com/community/file/1228772501955251081/community-based-travel-app
- **Summary**: Community-driven travel and city-guide application (Figma UI kit adopted by 1.3k+ users) where users share and verify local points of interest, transit tips, and accessibility details.
- **Core Features**:
  - **User-Generated City Guide**: Users share places of interest (restaurants, bars, shops, parks, museums) with location, contacts, descriptions, photos, and offered services.
  - **Credibility & Quality Ratings**: Dual rating system combining upvote/downvote credibility ranking (surfacing the most trustworthy info and filtering fake/inappropriate reviews) with 1–5 star place ratings.
  - **City Navigation**: Community tips on public transport (bus/train schedules) as well as driving and cycling routes.
  - **Inclusive Accessibility**: Dedicated accessibility tags for users with reduced mobility/wheelchairs (ramps, elevators, accessible restrooms, and parking spaces).

### 6.12 3D Hotel Scan — Photogrammetry & 60 FPS WebGL Gaussian Splatting
- **Period**: `2025`
- **Role**: 3D Graphics & Computer Vision Engineer
- **Demo Video**: [3D Hotel Scan Demo Video](/media/projects/3d_Hotel_Gaussian_Scanning/3D_Hotel_Scanning.mp4)
- **Summary**: 5-step pipeline digitizing hotel spaces for browser exploration using 360° captures, Metashape photogrammetry, AI masking for moving-people artifact removal, and compressed 3D Gaussian Splatting payloads for 60 FPS WebGL rendering on standard laptops (see `projects/3d-hotel-scan.md`).
