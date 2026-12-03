## 6. Projects & Technical Case Studies (STAR Deep-Dives)

> **Additional Full-Product Deep-Dives with Screenshots**: Simone's project portfolio in this Knowledge Base also includes dedicated deep-dive documents with UI screenshots for **FitRats** (`projects/fitrats.md`) and **GroomingPro** (`projects/groomingpro.md`).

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
- **Period**: `2026-04-01` – `2026-07-02`
- **Role**: Architect & Product Engineer
- **URL**: https://www.miocfo.com/
- **Summary**: Architected an AI financial analytics platform for SMEs and accountants, integrating banking feeds and invoice ingestion to generate real-time cash flow monitoring, predictive runway forecasting, and automated executive reporting.
- **Context**: MioCFO is an AI financial intelligence and cash-flow management platform built for SMEs and their accountants. Small and medium businesses typically lack real-time financial visibility — managing cash flow reactively via spreadsheets and delayed bank exports rather than live, predictive data.
- **Problem**: The platform needed to ingest heterogeneous data from banking feeds and invoice systems, normalise it in real time, and surface actionable intelligence (cash runway forecasting, spend categorisation, automated executive reporting) in a way that felt intuitive to non-technical finance users.
- **Actions**:
  - **Banking Feed Integration**: Connected live banking data sources, normalising transaction streams into a unified financial data model.
  - **Invoice Ingestion Pipeline**: Built automated invoice parsing and reconciliation workflows, reducing manual bookkeeping overhead.
  - **Real-Time Cash Flow Monitoring**: Implemented event-driven dashboards giving SMEs an always-current view of liquidity, burn rate, and upcoming obligations.
  - **Predictive Runway Forecasting**: Integrated ML-driven forecasting models to project cash runway under multiple spend scenarios, enabling proactive financial decision-making.
  - **Automated Executive Reporting**: Generated structured, scheduled financial summaries for accountants and business owners without manual data extraction.
- **Results**:
  - Delivered a fully operational AI financial analytics platform from architecture to production between April and July 2026.
  - Reduced manual financial reporting effort for SME clients through automated invoice reconciliation and scheduled executive summaries.
  - Enabled finance teams to shift from reactive to predictive cash management through real-time monitoring and runway forecasting.

### 6.3 Commigo — Real-Time Telemetry & Streamlined Onboarding under High Concurrency
- **Period**: `2024` – `2026`
- **Organization**: Commigo SRL
- **Role**: Co-Founder & Forward Deployed Product Engineer
- **URL**: https://www.commigo.it
- **Context**: Co-founded Commigo SRL, a B2B SaaS startup built from scratch to provide real-time interactive attendee engagement for enterprise clients during live exhibitions and corporate events.
- **Problem**: Clients initially requested an extensive suite of custom features because attendees were dropping off. Investigating system logs revealed the real bottleneck: complex registration and sign-up flows caused onboarding friction, and sudden traffic spikes when an entire room joined simultaneously caused latency.
- **Actions**:
  - Owned product strategy, client technical discovery across 10+ enterprise B2B clients, and full-stack delivery from zero to production.
  - Analysed real-time telemetry and pushed back on building bloated custom features, architecting a zero-install guest join flow with real-time WebSocket state synchronisation and failover on Node.js, React, and Docker.
- **Results & Verified Metrics**:
  - 10+ enterprise B2B clients.
  - Deployed across 15+ live events with 500+ active users.
  - Maintained 99.9% uptime during peak concurrency (30+ concurrent users per session).
  - Cut onboarding time by 40% and secured over €30,000 in commercial revenue.
- **Skills Used**: React, Node.js, Docker.

### 6.4 Hapgree — Multi-Tiered Data Ingestion, Receipt OCR & AI Fallback
- **Organization**: Hapgree SRL
- **Role**: Product & Mobile Engineer Consultant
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
  - Demo Video: https://www.youtube.com/watch?v=6SNgpwjNY0M
  - IEEE Paper: https://ieeexplore.ieee.org/abstract/document/11236242
- **Summary**: Spearheaded UX research and system engineering for real-time object tracking in high-speed mobile environments, awarded Best Poster at IEEE ISMAR 2025.
- **Context**: Initiated during an international research traineeship at the University of Glasgow HCI Lab with Prof. Stephen Brewster and expanded as Master's thesis research in Computer Science at the University of Salerno, culminating in publication and recognition at IEEE ISMAR 2025 in Daejeon, South Korea.
- **Problem**: In-vehicle Mixed Reality experiences suffer from tracking drift during vehicle acceleration and turns, alongside severe passenger motion sickness caused by visual-vestibular mismatch in moving cars.
- **Actions**:
  - Engineered a real-time in-vehicle Mixed Reality game in Unity and C# coupling computer vision object tracking with vehicle-motion-aware spatial anchoring.
  - Designed UX heuristics and visual comfort mitigations tailored for high-speed passenger environments, running structured user trials across Glasgow and Salerno.
  - Authored the peer-reviewed research paper and presented the work internationally at IEEE ISMAR 2025 in Daejeon, South Korea.
- **Results & Verified Metrics**:
  - Best Poster Award at IEEE ISMAR 2025 in Daejeon, South Korea.
  - Validated passenger comfort, motion sickness mitigation, and interaction stability in moving-vehicle Mixed Reality trials.
  - Published in IEEE ISMAR 2025 proceedings; contributed to Master's Degree in Computer Science (`110/110 with honours`).
- **Skills Used**: Unity (AR/VR), C#, Computer Vision (YOLO), HCI / UX Usability, Mixed Reality.

### 6.6 Botanic AR — Multi-User Collaborative Spatial System
- **Period**: `2023-12-01` – `2024-03-16`
- **Links**:
  - Demo Video: https://www.youtube.com/watch?v=5CqmI_l-LuI
  - IEEE Paper: https://ieeexplore.ieee.org/abstract/document/10536455
- **Summary**: Engineered a low-latency multi-user cooperative AR platform with real-time state synchronisation, presented and demonstrated live at IEEE VR 2024.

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
- **URL**: https://github.com/Everysimo/DarkPattern_Thesis
- **Summary**: Bachelor's thesis (`110/110 with honours`) combining web scraping pipelines, NLP semantic feature extraction, and Machine Learning classifiers to detect Dark Patterns and analyze user behavior (clicks, dwell time, navigation patterns).

### 6.10 Travelty (IUM) — Community-Based Travel & Accessibility App
- **Period**: `2022`
- **Organization**: University of Salerno (Human-Computer Interaction / IUM)
- **Links**:
  - GitHub: https://github.com/Everysimo/IUM-2022-travelty
  - Figma Community (used by 1.3k+ users): https://www.figma.com/community/file/1228772501955251081/community-based-travel-app
- **Summary**: Community-driven travel and city-guide application (Figma UI kit adopted by 1.3k+ users) where users share and verify local points of interest, transit tips, and accessibility details.
- **Core Features**:
  - **User-Generated City Guide**: Users share places of interest (restaurants, bars, shops, parks, museums) with location, contacts, descriptions, photos, and offered services.
  - **Credibility & Quality Ratings**: Dual rating system combining upvote/downvote credibility ranking (surfacing the most trustworthy info and filtering fake/inappropriate reviews) with 1–5 star place ratings.
  - **City Navigation**: Community tips on public transport (bus/train schedules) as well as driving and cycling routes.
  - **Inclusive Accessibility**: Dedicated accessibility tags for users with reduced mobility/wheelchairs (ramps, elevators, accessible restrooms, and parking spaces).
