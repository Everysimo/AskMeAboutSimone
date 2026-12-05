# HapGree — Full-Stack Technical CV Summary

## Project Overview
**HapGree** (https://www.hapgree.com/) is a full-stack, cross-platform mobile ecosystem for personal carbon footprint tracking, sustainable habit gamification, and CO₂ emission offsetting—comprising a **Flutter / Dart** mobile client and a **TypeScript / Fastify** API-first backend.

- **Period & Role**: `2024 – 2026` · Product & Mobile Engineer Consultant
- **Demo Video**: [Hapgree Demo Video](/media/projects/hapgree/Hapgree_Demo.mp4)

---

## Architecture & Design Patterns
- **Layered Architecture (MVVM + Services + Entities)**: Clean separation between UI (`view`), presentation logic (`viewModel`), state models (`model`), domain entities (`entity`), and application services (`Services`).
- **Dependency Injection & State Management (`provider`)**: Global (`MultiProvider`, `ChangeNotifierProvider`, `ProxyProvider2`) and route-scoped dependency injection.
- **Result / Error Pattern**: Explicit outcome handling via a custom `ResultAndError<T, E>` wrapper (`result_and_error` local package) paired with typed `ServiceError` enums.
- **Template Method & Service Layer**: `IServiceBase` / `HapGreeServiceBase` / `HapGreeGetService` hierarchy standardizing HTTP/multipart requests, JSON parsing, and status-to-error mapping.
- **OpenAPI Client + Facade**: Auto-generated REST client (`hapgree_client`) wrapped in `HapGreeApiContainer` with `HttpBearerAuth`.
- **Event Bus & Reactive Notifiers**: Custom event and reactive state wrappers (`Event`, `ValueEvent<T>`, `ListNotifier`, `SetNotifier`) built on `ChangeNotifier` / `ValueNotifier`.
- **Declarative, Type-Safe & Role-Based Routing (`go_router`)**: Centralized navigation using `RouteEnum`, `ShellRoute`, auth/network redirect guards, and a role-configured persistent bottom navigation bar (`persistent_bottom_nav_bar_v2`) for `user` and `admin` roles.
- **Multi-Environment Flavor Configuration**: Dynamic API endpoint and Firebase setup across `prod`, `dev`, and `local` flavors.

---

## Key Features & Visual Showcase

### 1. Onboarding, Dashboard & Activity Recap
A multi-step onboarding flow introduces users to the app's sustainability goals and community features. The main dashboard provides a weekly progress ring view, a daily CO₂ summary compared against the average per person, quick-entry cards for Mobility, Food, and Energy, synced physical activity metrics, and a paginated feed of recent CO₂ activities.

| Onboarding | Daily & Weekly Recap | Physical Activity & Recent Feed |
| :---: | :---: | :---: |
| <img src="Screenshots/Onboarding.jpeg" width="220" alt="Onboarding" /> | <img src="Screenshots/HomePage_Recap.jpeg" width="220" alt="Home Dashboard" /> | <img src="Screenshots/HomePage_reacp_Movement.jpeg" width="220" alt="Activity Feed" /> |

### 2. Automatic Mobility Tracking & Driving Analysis
A background service (`flutter_background_service`) paired with `geolocator` and a custom `TrackingStateMachine` automatically detects driving sessions, displays a live speedometer and route map (`google_maps_flutter`) with a persistent OS notification, and computes driving behavior statistics (distance, average speed, harsh events, and driving score).

| Background Tracker & Live Map | Driving Analysis Statistics |
| :---: | :---: |
| <img src="Screenshots/Background_Movement_Tracker.jpeg" width="220" alt="Background Movement Tracker" /> | <img src="Screenshots/Background_MOvement_Tracker_Statistics.jpeg" width="220" alt="Driving Statistics" /> |

### 3. Health & Fitness App Integration
Connects natively with **Google Health Connect** (Android) and **Apple Health** (iOS) via the `health` package to automatically sync daily steps and walking/running distance into the user's carbon footprint profile.

| Health Connect / Apple Health Sync |
| :---: |
| <img src="Screenshots/FitnessAPp_Integration.jpeg" width="220" alt="Fitness App Integration" /> |

### 4. Food Tracking, Barcode Scanning, AI Fallback & Receipt OCR
Users can log food emissions by scanning product barcodes (`mobile_scanner`) against **OpenFoodFacts** (with Agribalyse CO₂ data and an AI/database fallback lookup), or by capturing receipts and energy bills processed with on-device OCR (`google_mlkit_text_recognition`) to extract items and compute total CO₂.

| Barcode Scanner | AI / Database Fallback | Extracted Receipt Items |
| :---: | :---: | :---: |
| <img src="Screenshots/Barcode__scanning.jpeg" width="220" alt="Barcode Scanning" /> | <img src="Screenshots/AI_resarch_fallback.jpeg" width="220" alt="AI Research Fallback" /> | <img src="Screenshots/Recipes_Extracted.jpeg" width="220" alt="Receipts Extracted" /> |

### 5. Gamification: Challenges, Groups & Leaderboards
Drives engagement through daily and weekly individual/group CO₂ challenges with countdown timers and reward claiming, public and private CO₂ groups with invite codes, and podium-style leaderboards filterable by global, daily, weekly, and monthly timeframes.

| Challenges & Rewards | CO₂ Groups | Group Leaderboards |
| :---: | :---: | :---: |
| <img src="Screenshots/ChallengesAndRewards.jpeg" width="220" alt="Challenges and Rewards" /> | <img src="Screenshots/Groups.jpeg" width="220" alt="Groups" /> | <img src="Screenshots/Leaderbords.jpeg" width="220" alt="Leaderboards" /> |

### 6. Carbon Offsetting, Payments & Eco-Merchants
Users can browse verified carbon-offsetting projects, redeem QR/manual offset codes, calculate custom EUR-to-kg CO₂ compensation amounts (with day/week/month/year presets), complete payments via **PayPal** or card, and explore eco-friendly merchants on an interactive map.

| Offsetting Projects | Flexible Amount Calculator | PayPal Checkout |
| :---: | :---: | :---: |
| <img src="Screenshots/OffsettingProgects.jpeg" width="220" alt="Offsetting Projects" /> | <img src="Screenshots/Amount_Offsetting.jpeg" width="220" alt="Amount Offsetting" /> | <img src="Screenshots/Paypal_offsetting.jpeg" width="220" alt="PayPal Offsetting" /> |

### 7. Authentication, Profile & Admin Panel
- Token-based authentication with secure persistence (`flutter_secure_storage`), initial baseline questionnaire, profile/goals/notification preferences management, and an Admin section for user metrics and content (*Tips*) management.

---

## Tech Stack & Integrations
- **Framework & Language**: Flutter, Dart (`^3.5.4`), `flutter_localizations`, `intl`.
- **State Management & Navigation**: `provider`, `go_router`, `persistent_bottom_nav_bar_v2`.
- **UI & Data Visualization**: `fl_chart`, `google_fonts`, `flutter_svg`, `cached_network_image`, `showcaseview`, `carousel_slider`.
- **Backend & Security**: OpenAPI REST client (`hapgree_client`), `http`, `flutter_secure_storage`.
- **Firebase**: `firebase_core`, `firebase_messaging` (FCM push notifications and topic subscriptions).
- **Maps, GPS & Background Processing**: `google_maps_flutter`, `geolocator`, `latlong2`, `flutter_background_service`, `flutter_local_notifications`, `app_tracking_transparency` (iOS ATT).
- **Vision, OCR & Scanning**: `google_mlkit_text_recognition` (on-device OCR), `mobile_scanner` (QR & Barcode), `openfoodfacts` (food database and Agribalyse CO₂ data), `camera`, `image_picker`.
- **Health & OS Utilities**: `health` (Apple Health / Health Connect), `permission_handler`, `share_plus`, `url_launcher`, `device_info_plus`.
- **Testing**: `flutter_test`, `mockito` (unit tests for tracking state machine and iOS tracking integration tests).

---

## Backend Architecture, Tech Stack & DevOps (`hapgree-service`)

### Architecture & Design Patterns
- **API-First Contract-Driven Development**: Shared OpenAPI specification (`@commigo/ts-to-openapi` + `zod` in a dedicated submodule) drives code generation for both the TypeScript/Fastify server stubs and the Flutter Dart client (`hapgree_client`).
- **Controller–Service–Model Pattern**: Generated Fastify controllers handle Zod request validation and delegate to hand-written services (`src/api/*/service/`) and data/external models (`src/models/`), keeping generated code cleanly separated from business logic.
- **Result / Error Tuple Pattern**: Services return explicit `ResultAndError<T>` tuples (`[data, null] | [null, error]`), mirroring the frontend's error-handling pattern, with manual transaction commit/rollback (`TransactionKysely`).
- **Interceptor-Based Auth & RBAC**: Custom Bearer token validation (`AuthMiddleware(allowedRoles)`) wired per-endpoint via Fastify `preHandler` interceptors, verifying token expiration and user roles (`user` / `admin`) against MySQL.

### Backend Tech Stack & Integrations
- **Runtime & Framework**: Node.js, TypeScript (`^5.8.3`, strict ESM, bundled with `tsup`), Fastify (`^5.2.1` with `@fastify/multipart` and `@fastify/static`).
- **Database & Querying**: MySQL (`mysql2`) accessed through **Prisma** (`^6.15.0`, schema & migrations), **Kysely** (`^0.28.2` + `prisma-kysely` for type-safe SQL queries), and connection pooling.
- **Validation & Scheduling**: `zod` (`^3.25.56`) for runtime schema validation; `node-cron` (`^4.2.1`) for scheduled background jobs and push notification triggers.
- **PayPal REST API v2**: Direct `axios` integration using OAuth2 `client_credentials` for order creation (`EUR`), status verification, and payment capture.
- **Firebase Admin (`firebase-admin`)**: Server-side FCM push notifications to topics and per-user device tokens.
- **Upstream Platform Integration**: OpenAPI-generated `axios` clients integrating with the core carbon-credit platform for offsetting orders/certificates, food EAN/receipt processing, and auth delegation.
- **Mobile Deep Linking**: Serves `.well-known/apple-app-site-association` (iOS) and `assetlinks.json` (Android).

### DevOps & CI/CD
- **Containerization**: Multi-stage `Dockerfile` (OpenAPI spec compilation → server codegen → `tsc`/`tsup` build & `prisma generate` → Node 20 runtime with `tini`, `logrotate`, and automated `prisma migrate deploy`) + `docker-compose.yaml` (MySQL + API server).
- **CI/CD (GitLab CI)**: Automated `build` and `deploy` pipelines pushing Docker images to a private registry and deploying via SSH + Docker Compose to staging (`main` → `api-testing.hapgree.com`) and production (Git tags → `api.hapgree.com`).
