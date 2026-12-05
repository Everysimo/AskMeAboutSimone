# FitRats — Online Personal Training & Workout Authoring Platform

**FitRats** is a full-featured, multi-role **online coaching and workout-tracking platform** built with **Flutter (Web & Mobile)**. Designed for personal trainers, athletes, and platform administrators, it unifies multi-week program authoring, client onboarding, real-time workout execution, check-in tracking, and PDF export in a single high-performance application.

> **Product Engineering Focus:** FitRats bridges complex fitness domain modeling (7 training block methodologies, multi-week progressions, weighted muscle-volume analytics) with a fast, responsive UI and a strict, scalable **Feature-First Evolved MVVM + Riverpod** architecture.

---

## Tech Stack at a Glance

| Layer | Technologies |
| :--- | :--- |
| **Framework & Runtime** | Flutter, Dart `^3.10.1`, WebAssembly (`flutter build web --wasm`) |
| **State Management & Reactivity** | `riverpod` / `hooks_riverpod` (`^3.1.0`), `flutter_hooks`, `rxdart` (debounced streams) |
| **Navigation & Guards** | `go_router` (`^17.0.0`) with `ShellRoute` & role-based `AuthGuard`s |
| **API & Code Generation** | OpenAPI (`swagger_dart_code_generator`), `chopper`, `dio`, `freezed`, `json_serializable` |
| **UI & Design System** | Material 3, `google_fonts` (Inter), `lucide_icons`, `flutter_animate` |
| **Utilities & Media** | `pdf` & `printing`, `qr_flutter`, `image_picker`, `file_picker`, `video_player` / `chewie` |

---

## How It Works — Product & Feature Walkthrough

FitRats serves **three distinct user roles**—**Coach**, **Client**, and **Admin**—from a single codebase, automatically routing each authenticated user to their tailored workspace.

### 1. Public Landing & Frictionless Client Onboarding

New visitors land on a modern, responsive marketing page highlighting the platform's coaching capabilities and beta access CTA.

![FitRats Landing Page](/media/projects/fitrats/LandingPage.png)

Onboarding new clients requires zero friction:
- **Coach Invite Links:** Coaches generate a personal invite URL (`/invite/:nickname`) directly from the dashboard or client list.
- **QR Code & Magic-Link Access:** Each client profile includes a scannable QR code and a copyable magic login link (`?user=<token>`) so clients can jump straight into their active workout plan on mobile.

![Coach Invite Link Modal — Invite Client Modal](/media/projects/fitrats/Invite_Clients.png)

![Client QR Code & Magic Login — Client QR Code](/media/projects/fitrats/Clients_QR.png)

---

### 2. Coach Workspace

#### Home Dashboard, Calendar & Notification Center
Coaches start their day on a unified command center featuring:
- **KPI Summary Cards:** Total clients, active workout plans, and plans expiring within 7 days.
- **Interactive Monthly Calendar & Daily Tasks:** Color-coded schedule items paired with a daily task manager (create, complete, delete tasks).
- **Notification Center:** Real-time alerts highlighting client plans that require renewal or review.

![Coach Dashboard & Calendar — Coach Dashboard and Calendar](/media/projects/fitrats/Home_Calendar.png)

![Notification Center](/media/projects/fitrats/Notification.png)

#### Client Management & Check-Ins
- **Paginated Client Directory:** Searchable, status-filtered (`Active` / `Inactive`) list with pending invite acceptance/rejection, quick plan assignment, and client profile inspection.
- **Recurring Check-In Rules:** Configure automated check-in intervals (`startDate`, `intervalDays`), review check-in timelines, create ad-hoc check-ins, and exchange progress photos/files.

![Client Directory](/media/projects/fitrats/Clients_List.png)

#### Multi-Week Workout Plan Creator (`CreazioneScheda`)
The core authoring studio is built for speed and domain depth:
- **Multi-Week & Multi-Day Structure:** Organize plans across weeks and training days with copy/duplicate support and local draft persistence (`SharedPreferences`).
- **7 Training Block Methodologies:**
  - `Normal` (standard sequential sets/reps)
  - `Super Set` (paired exercises with rest after the full round)
  - `Circuit` (multi-exercise rounds with configurable rest)
  - `Back Off` (heavy top sets followed by reduced-load volume sets)
  - `Drop Set` (intra-set weight reductions and extra reps)
  - `AMRAP` (As Many Rounds/Reps As Possible within a time cap)
  - `EMOM` (Every Minute On the Minute intervals)
- **Progressions & Exercise Pool Sidebar:** Apply progression rules (`None`, `Max Weight`, `All Sets`), search/filter exercises by muscle group or strength category, and track where each exercise is used across days.
- **Real-Time Muscle Volume Analytics:** Inspect primary and secondary weighted set counts (`1.0x` / `0.5x` multipliers) per day and per week to balance programming volume.

![Workout Plan Creator](/media/projects/fitrats/Training_sheet_Creator.png)

![Muscle Volume Statistics — Training Sheet Statistics](/media/projects/fitrats/Training_sheet_Statistics.png)

#### Exercise Library, Templates, Plan Archive & PDF Export
- **Exercise Library:** Filterable catalog by muscle group and strength pattern, supporting custom exercise creation, media uploads, and custom exercise aliases.
- **Reusable Templates:** Save and edit multi-week **Progression Templates** and **Exercise Pool Templates** to accelerate recurring program design.
- **Plan Archive & Protection:** Manage saved plans, duplicate them, assign them to clients, or lock assigned plans to prevent accidental edits.
- **Customizable PDF Export:** Generate client-ready PDF workout sheets (`pdf` + `printing`) with toggles for exercise images, coach notes, descriptions, and instructions, plus week-over-week **Progress Comparison** tables.

![Exercise Library](/media/projects/fitrats/Exercises_list.png)

![Progression Templates](/media/projects/fitrats/Templates.png)

![Saved Plans Archive — Training Sheets Archive](/media/projects/fitrats/Training_sheets_list.png)

---

### 3. Client Mobile Experience

Clients access a clean, mobile-first interface focused on execution and consistency:
- **Active Workout Execution (`VisualizzazioneScheda`):** Navigate between weeks and days, view block-specific layouts (including Super Sets, Circuits, Drop Sets, Back Off, AMRAP, and EMOM), log `Kg` and `Reps` per set alongside previous-session benchmarks, and submit session completion ratings/feedback.
- **Exercise Guides & Media:** Tap any exercise to open a modal with media previews and step-by-step execution instructions.
- **Workout & Check-In History (`VisualizzazioneWorkoutsPassati`):** Browse a monthly calendar showing completed workouts and scheduled check-in dates, and upload progress photos (`ClientChecks`).

![Active Workout Sheet — Client Mobile Workout Sheet](/media/projects/fitrats/Scheda_Mobile_Cliente.png)

![Exercise Instructions Modal — Client Mobile Exercise Info](/media/projects/fitrats/Info_Esercizio_Mobile_Cliente.png)

![Workout & Check-In History — Client Mobile History](/media/projects/fitrats/Storico_Mobile_Cliente.png)

---

### 4. Admin Backoffice

Platform administrators have a dedicated, guarded workspace (`/admin`):
- **Coach Directory & Impersonation:** Paginated user list with search and one-click impersonation login links (`?user=<token>`) for rapid customer support.
- **Email Campaign Manager:** Create TEXT/HTML email templates, preview layouts, send test emails with file attachments, and launch rate-limited bulk campaigns with read-receipt tracking.

---

## Architecture & Engineering Deep Dive

FitRats follows a **Feature-First Evolved MVVM** architecture backed by **Riverpod 3**, engineered to keep UI widgets purely declarative, isolate domain logic, and minimize unnecessary widget rebuilds.

### 1. Macro Organization: `Commons` vs `Core`

The `lib/` directory is split into two clear boundaries:
- **`lib/Commons/`**: Application-agnostic, reusable infrastructure—pagination notifiers, RxDart stream debounce helpers, `GoRouter` auth guards, Riverpod mutation builders, infinite-scroll views, and design system documentation.
- **`lib/Core/`**: Application-specific business logic, API configuration, global providers, routing, and **19 feature modules** under `lib/Core/features/`:

```text
lib/
├── main.dart                     # Flavor init (ENVIRONMENT), intl setup, ProviderScope
├── Commons/                      # Reusable platform primitives
│   ├── Models/                   # PaginationModel, PaginationResult, CreateIssueDto
│   ├── Providers/                # NotifierAsyncPagination, ChangeableNotifier, createFilteredProvider
│   ├── Routing/                  # AsyncBaseGuard, AuthGuard, AsyncBaseRoleRedirecter
│   ├── Services/                 # IssueService (Dio)
│   ├── Utils/                    # AsyncValueExtension, NavigatorKey, collection extensions
│   ├── View/                     # MutationBuilder, InfiniteScrollCustomView, SidebarLayout, Auth widgets
│   └── docs/                     # Internal engineering guides (MVVM, Providers, Pagination, Design)
└── Core/
    ├── Config/                   # AppConfig (dev/staging/prod), AppTheme, OpenAPI spec
    ├── Models/                   # UserModel sealed class (CoachProfile | ClientProfile | AdminProfile)
    ├── Providers/                # jwtProviderAsyncChangable, userProvider, dioProvider, Chopper provider
    ├── Routing/                  # app_router.dart (GoRouter + ShellRoutes)
    ├── Services/                 # Generated OpenAPI/Chopper client, Dio services, LocalSchedaService
    └── features/                 # 19 Feature-First modules
        ├── LandingPage/          # Public marketing page
        ├── Login/ & Signup/      # Auth + Coach registration + Client invitation flow
        ├── Dashboard/            # Coach home, calendar, tasks, notifications
        ├── Clients/              # Client directory, details, QR/magic-link, plan assignment
        ├── CreazioneScheda/      # Workout builder (7 block types, progressions, volume stats)
        ├── CoachSchedaDetails/   # Plan inspection, duplication, assignment
        ├── CreazionePdf/         # Interactive PDF preview & export
        ├── ExercisePoolTemplates/# Reusable exercise pool presets
        ├── ProgressionTemplates/ # Reusable multi-week progression presets
        ├── Checks/               # Coach check-in rules, timeline & media
        ├── ClientChecks/         # Client check-in view & photo uploads
        ├── ProgressComparison/   # Week-over-week load progression analytics
        ├── VisualizzazioneScheda/# Client active workout execution & logging
        ├── VisualizzazioneWorkoutsPassati/ # Client workout & check-in history calendar
        └── Admin*/               # AdminLogin, AdminUsers, AdminEmail, Admin scaffold
```

---

### 2. Evolved MVVM + `ScreenLoader` Pattern

To prevent UI widgets from knowing about Riverpod providers, services, or business rules, every screen is wired through a dedicated **`ScreenLoader`** and a **static `ViewModel`**:

```mermaid
flowchart LR
    R["GoRouter / AuthGuard"] --> SL["ScreenLoader (ConsumerWidget)"]
    SL -->|ref.watch| P["Providers & Selectors"]
    SL -->|ref.watch notifier| C["Controller (Notifier)"]
    P --> VM["Static ViewModel"]
    C -->|callbacks| VM
    VM -->|produces| DTO["Immutable DTO (Freezed)"]
    SL -->|passes DTO| V["Pure View (StatelessWidget)"]
    V -->|user event| C
    C --> DH["DataHelpers / Services"]
    DH -->|updates| P
```

**Why this matters:**
- **Pure Declarative Views:** `Screens` and `Widgets` are `StatelessWidget`s receiving only immutable DTOs and `VoidCallback`s—making them easy to preview, refactor, and test in isolation.
- **Stateless `ViewModel` Mappers:** `ViewModel`s use a private constructor (`ViewModel._()`) and `static` methods to format strings, compute derived indices, and bind callbacks into DTOs without holding internal state.
- **Scoped Mutations:** All state mutations flow through `Controller`s (and shared `DataHelpers` in complex features like `CreazioneScheda`), never directly from UI callbacks.
- **Rebuild Optimization:** `Selectors` derive granular slices of state so heavy screens (like the workout builder) only rebuild affected subtrees.

---

### 3. Role-Based Routing & Authentication Flow

`lib/Core/Routing/app_router.dart` manages navigation with `GoRouter`, supporting **magic-link token injection** (`?user=<token>`) for both client QR onboarding and admin impersonation:

```mermaid
flowchart TD
    Req["Incoming Route / URL"] --> TokenCheck{"Has ?user=token?"}
    TokenCheck -->|Yes| SaveJWT["jwtProviderAsyncChangable.setToken()"]
    TokenCheck -->|No| RouteMatch["Match Route"]
    SaveJWT --> RouteMatch

    RouteMatch -->|"Public (/landing, /login, /signup, /invite/:nickname)"| PublicView["Render Public Screen"]
    RouteMatch -->|"Root (/)"| RoleRedirect["AsyncBaseRoleRedirecter (watches userProvider)"]

    RoleRedirect -->|CoachProfile| CoachShell["ShellRoute + AuthGuard(coach)"]
    RoleRedirect -->|ClientProfile| ClientShell["ShellRoute + AuthGuard(client)"]
    RoleRedirect -->|AdminProfile| AdminShell["ShellRoute + AuthGuard(admin)"]
    RoleRedirect -->|null / error| Landing["Redirect to /landing"]

    CoachShell --> CoachRoutes["/coach, /coach/nuova-scheda, /coach/clienti, /coach/schede, /coach/esercizi..."]
    ClientShell --> ClientRoutes["/cliente, /cliente/workouts-passati"]
    AdminShell --> AdminRoutes["/admin, /admin/email, /admin/email/campaign/:id"]
```

---

### 4. Async Pagination & Debounced Search

Lists across the app (Clients, Exercises, Saved Plans, Check-ins, Admin Users) share a standardized pagination pipeline in `lib/Commons/Providers/`:

```mermaid
sequenceDiagram
    participant UI as "InfiniteScrollCustomView"
    participant Ctrl as "Controller"
    participant Search as "ChangeableNotifier<String>"
    participant Rx as "createFilteredProvider (RxDart)"
    participant Page as "FutureProvider.family(page)"
    participant Paginator as "NotifierAsyncPagination<T>"

    UI->>Ctrl: onSearchChanged(query)
    Ctrl->>Search: setValue(query)
    Search->>Rx: debounceTime(500ms)
    Rx-->>Paginator: dependency changed -> reset & fetch page 1
    Paginator->>Page: read(page: 1)
    Page-->>Paginator: PaginationResult<T>
    Paginator-->>UI: AsyncData(PaginationModel<T>)
    UI->>Ctrl: scroll near bottom -> onLoadMore()
    Ctrl->>Paginator: fetchNextPage()
    Paginator->>Page: read(page: N+1)
    Page-->>Paginator: append items
```

---

### 5. API Layer, Code Generation & Design System

- **Dual HTTP Stack with OpenAPI Codegen:**
  - `swagger_dart_code_generator` generates strongly typed models, enums, and `Chopper` services (`FitratsOpenapi`) directly from `lib/Core/Config/OpenApi/FitratsBackend/Fitrats_Openapi.json`.
  - `Dio` (`dioProvider`) handles custom multipart uploads (check-in images, email attachments) and paginated endpoints, sharing the same JWT Bearer interceptor.
- **Offline Draft Persistence:** `LocalSchedaService` persists in-progress workout plans in `SharedPreferences` so coaches never lose work during long authoring sessions.
- **Design System:** Styled around a solid, high-contrast **Tailwind & Framer-inspired** aesthetic (`lib/Core/Config/theme.dart`, `lib/Commons/docs/LineeGuidaDesign.md`) using **Inter** typography, **Lucide** icons, and `flutter_animate` staggered transitions.

---

## Running & Building Locally

### Environment Flavors
The app resolves its backend URL via `--dart-define=ENVIRONMENT=<flavor>` in `lib/Core/Config/AppConfig.dart`:
- `dev` (default): `http://localhost:3000`
- `staging`: `https://fitratsbackend.onrender.com`
- `prod`: `http://fitrats.com`

### Commands

```bash
# Install dependencies
flutter pub get

# Run code generation (Freezed, JSON Serializable, Swagger/Chopper)
dart run build_runner build --delete-conflicting-outputs

# Run in local development mode
flutter run -d chrome --dart-define=ENVIRONMENT=dev

# Build for production/staging Web with WebAssembly
flutter build web --dart-define=ENVIRONMENT=staging --wasm
```

---

## Traction & Verified Metrics
- **Period & Role**: `01/2026 – 05/2026` · Co-Creator & Lead Developer.
- **Demo Video**: [FitRats Demo Video](/media/projects/fitrats/FitRatsDemo.mp4)
- **Backend & Infrastructure**: Connected the Flutter/Riverpod WebAssembly & mobile client to a **Node.js and PostgreSQL** backend containerized with **Docker**.
- **Beta Validation**: Streamlined workout creation and client tracking for **10 personal trainers** by conducting hands-on user testing calls and iterating core product features continuously from concept to production.
