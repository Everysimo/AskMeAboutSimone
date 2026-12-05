# MioCFO — Project Overview

**MioCFO** is a SaaS financial management and treasury platform ("Virtual CFO") designed for SMEs, accounting firms, and financial advisors. It centralizes bank accounts, electronic invoicing, payment deadlines, P&L statements, cashflow forecasting, and business KPIs, automating document extraction and categorization via AI.

- **Demo Video**: [MioCFO Demo Video](/media/projects/miocfo/mioCFO.mp4)

---

## 1. Architecture & Design Patterns

The project is split into two main folders/repositories, `MioCfoFrontend` and `MioCfoBackend`, connected via a shared **OpenAPI** contract.

### Frontend (`MioCfoFrontend`)
- **Feature-Based MVVM / `ScreenLoader` Pattern** (`src/Core/features/<Feature>/`):
  - `State` (`*Atoms.ts`): client state via **Jotai** and server state via `atomWithQuery` / `atomWithMutation` (`jotai-tanstack-query`).
  - `ViewModel` (`*ViewModel.ts`): pure mappers transforming query results into typed DTOs with uniform `loading | error | success` state handling (`LoadableState`).
  - `Controller` (`use*Controller.ts`): custom hooks encapsulating mutations, cache invalidation, and navigation.
  - `ScreenLoader` (`*ScreenLoader.tsx`): wires `State`, `ViewModel`, and `Controller` into the `View`.
  - `View` (`Screens/`, `Components/`): pure presentational UI components.
- **Contract-First API Client:** typed HTTP client (`openapi-fetch`) auto-generated from the backend OpenAPI schema (`openapi-typescript`).
- **RBAC & Layout Shell:** JWT authentication via `AuthContext` + `ProtectedRoute` with 3 roles (`user`, `admin_aziendale`, `super_admin`). `MainLayout` adapts sidebar navigation and feature access by role and subscription plan.

### Backend (`MioCfoBackend`)
- **Modular NestJS Monolith (Layered):** domain-driven modules (`Controller → Service → PrismaService`) backed by shared infrastructure in `src/commons/`.
- **OpenAPI-Driven:** auto-generates `MioCfo_Openapi.json` and Swagger UI (`/api`) on startup.
- **Async Processing & Resilience:**
  - LLM rate-limiting via `p-queue` (`GeminiQueueService`) plus per-user sequential upload queues.
  - DB-backed task tracking (`ContoUploadTask`, `FatturaUploadTask`) with automatic orphan recovery on startup (`OnModuleInit`).
  - PostgreSQL transactional advisory locks (`pg_try_advisory_xact_lock`) to prevent race conditions.
- **AI Document Pipelines:**
  - **Gemini Structured Output + Deterministic Reconciliation** (`AiParserService`, `AiInvoiceParserService`): parses PDF bank statements, PDF invoices, and images with Zod schema validation and mathematical balance reconciliation.
  - **LangGraph Multi-Agent Pipeline** (`src/conti/bank-statement-parser/`): `StateGraph` with initial document classification and parallel per-page fan-out (`Send`) over multimodal inputs (rasterized PDF pages via `mupdf` + extracted text), traced and evaluated with **Langfuse**.
- **Scheduled Jobs (`@nestjs/schedule`):** per-minute cron for LLM invoice categorization and daily cron to mark overdue deadlines.

---

## 2. Tech Stack

| Layer | Core Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite (SWC), Tailwind CSS, shadcn/ui (Radix UI), Lucide Icons |
| **State & Data (FE)** | Jotai, TanStack Query v5 (`jotai-tanstack-query`), `openapi-fetch`, `openapi-typescript`, React Hook Form, Zod, Recharts, React Router v6 |
| **Backend** | NestJS 11, Fastify (`@fastify/multipart`), TypeScript, `@nestjs/schedule`, `p-queue` |
| **Database & Auth** | PostgreSQL, Prisma 7 (`@prisma/adapter-pg`), JWT (`@nestjs/jwt`), `bcrypt` |
| **AI & Observability** | Google Gemini (`@google/generative-ai`), LangChain & LangGraph (`@langchain/langgraph`), Langfuse (tracing & evals) |
| **Documents & Storage** | `pdf-lib`, `pdf-parse`, `mupdf`, `fast-xml-parser` (FatturaPA & Corrispettivi XML), `adm-zip`, Cloudinary |

---

## 3. Core Features & Screenshot Mapping

All screenshots are available under `/media/projects/miocfo/`.

| Feature / Area | FE Route / BE Module | Screenshot | Description |
|---|---|---|---|
| **Landing Page** | `/` (`Landing`) | ![MioCFO Landing Page](/media/projects/miocfo/LandingPage.png) | Public product landing page ("Your Virtual CFO"), free-trial CTAs, and dashboard preview. |
| **Bank Accounts & Liquidity** | `/conti-correnti` · `conti` | ![Bank Accounts and Liquidity](/media/projects/miocfo/Bank_accounts.png) | Overview of connected and manual bank accounts, total available liquidity, balance reconciliation alerts, and AI PDF bank statement import. |
| **Consolidated Transactions** | `/transazioni` · `conti` | ![Consolidated Transactions](/media/projects/miocfo/Transactions.png) | Unified multi-account transaction ledger with totals (inflows, outflows, net cashflow), per-account breakdown, and automatic categorization (Nature & Purpose). |
| **Invoicing & AI Upload** | `/fatture` · `fatture`, `fatture-tasks` | ![Invoicing and AI Upload](/media/projects/miocfo/Invoices.png) | Drag-and-drop upload for FatturaPA XML, PDFs, and bulk images; issued/received invoice list with search, filters, and AI accounting categorization. |
| **Invoice & VAT Statistics** | `/fatture` · `fatture` | ![Invoice and VAT Statistics](/media/projects/miocfo/Invoices_Statistics.png) | Monthly taxable revenue vs. cost charts and VAT calculation breakdown (credit, debit, net VAT). |
| **Deadlines & Cash Runway** | `/scadenzario` · `scadenze` | ![Deadlines and Cash Runway](/media/projects/miocfo/Invoices_payments_Deadlines.png) | Monthly/weekly calendar of expected inflows and outflows, urgent/overdue deadlines panel, and simplified cash runway projection. |
| **Income Statement (P&L)** | `/area-economica` · `conto-economico` | ![Income Statement P&L](/media/projects/miocfo/Economic_account.png) | Monthly/annual P&L breakdown showing revenues, production costs, 1st & 2nd operating margins, and personnel costs. |
| **Forecasting (Planned vs. Actual)** | `/previsioni` · `scadenze` | ![Forecasting Planned vs Actual](/media/projects/miocfo/Forecasting.png) | Monthly planned vs. actual trend charts for revenues, costs, and cashflow, with YTD summary metrics. |
| **KPIs & Analytics** | `/kpi-report` · `kpi` | ![KPIs and Analytics](/media/projects/miocfo/KPI.png) | Real-time financial KPIs (Revenues, First Margin, EBITDA, Cash Flow, DSO, DPO) with accrual/cash logic explanations and multi-year comparison. |

### Additional Features (without dedicated screenshots)
- **Electronic Daily Receipts (`corrispettivi`):** XML and bulk ZIP import/parsing for Italian *Corrispettivi Telematici*.
- **Admin & Super Admin Panels** (`/clienti`, `/kpi-clienti`, `/flussi-clienti`, `/utenti-globali`, `/piani`, `/fatturazione`, `/kpi-interni`): multi-client management for advisors, SaaS plan administration, and user impersonation.

---

## 4. Production Traction & Verified Metrics
- **Period & Role**: `04/2026 – Present` · Co-Creator & Lead Developer.
- **Document Throughput**: Configured background task queues (`p-queue`, DB-backed upload tasks with orphan recovery, PostgreSQL advisory locks) to parse **1,000+ financial documents**.
- **AI Accuracy & UX Fallback**: Achieved **95% automated categorization accuracy** on cash flows using Gemini APIs + LangGraph + Zod deterministic reconciliation + Langfuse evals, paired with a rapid-review UX fallback for frictionless manual correction of low-confidence entries.
- **Beta Adoption**: Delivered real-time financial insights and shipped end-to-end features for **20 active SME beta users** through weekly direct user interviews.
