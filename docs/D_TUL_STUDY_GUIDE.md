# D-TUL — Technical Study Guide (Local State & Scaling)

This guide documents the current architectural state of the **D-TUL** project in its local development phase, explaining how data flows, how it is stored, and what happens as we transition to production.

---

## 1. Current Local Architecture

D-TUL is a high-precision compliance intelligence system. Locally, it operates as a **Zero-Server Deterministic Engine** using the following stack:

- **Frontend**: Next.js 16.2.2 (React 19 / Turbopack).
- **Logic**: Client-side TypeScript mappings for 5 regulatory instruments.
- **Persistence**: Temporary, in-memory repositories (Mocks).
- **Communication**: Internal REST APIs (`/api/scan`, `/api/collect`, `/api/outreach`).

---

## 2. Data Storage & Management

Currently, data in D-TUL is managed through a **Data Access Layer (DAL)** that isolates business logic from the storage implementation.

### A. Repositories (The Mocks)
Data is currently stored in **volatile memory** (RAM). Refreshing the dev server process clears this data.
- **`leadRepository.ts`**: Stores identified users (email + organization). Uses a JS `Map`.
- **`repository.ts`**: Stores compliance scan results (scores, statutory exposure, timestamps). Uses a JS `Map`.
- **`interactionRepository.ts`**: Stores behavioral events. Uses a JS `Array`.

### B. Extraction Logic (The Outreach Vector)
Data is extracted and synthesized at the `/api/outreach` endpoint.
- **Exposure Aggregation**: Sums all statutory penalties across multiple instruments for a single lead.
- **Interaction Entropy**: Analyzes raw behavioral data (e.g., `rage_clicks`, `scroll_depth_pct`) to determine user "friction."
- **Mandate Generation**: Produces a clinical, deterministic text output based on the analyzed data.

---

## 3. The "Ghost Loophole" Tracking Scheme

D-TUL uses a sophisticated behavioral tracking scheme to maximize lead conversion while maintaining privacy standards.

1. **Pre-Consent (Ghost Phase)**: 
   - `tracker.ts` captures every interaction (mouse moves, scrolls, "rage" clicks).
   - This data is **buffered in `sessionStorage`** on the user's browser.
   - **Nothing is sent to the server** during this phase.
2. **Consent/Identification (Active Phase)**:
   - When a user enters their email in an "Instrument Gate," `analytics.identify()` is triggered.
   - The "Ghost Queue" is immediately flushed from `sessionStorage` to `/api/collect`.
   - The server promotes the anonymous session ID to a **Lead ID**.

---

## 4. Verification & Testing History

The following quality gates have been executed locally:

| Test Type | Tooling | Outcome | Result |
|---|---|---|---|
| **Structural Logic** | `InstrumentEngine.tsx` | PASS | Verified deterministic scoring for all 5 instruments. |
| **Data Abstraction** | Type Integrity | PASS | `npx tsc --noEmit` confirmed 100% alignment across DAL. |
| **State Continuity** | Ghost Queue Flush | PASS | Verified interaction points persist accurately after lead identification. |
| **API Stress** | `/api/collect` | PASS | Confirmed batch ingestion of behavioral events without packet loss. |

---

## 5. Roadmap to Live Scale

When we move D-TUL to "Production" (Vercel + Real DB), the following changes occur:

### A. Persistence Evolution (SQL)
We transition from JS `Map` objects to a persistent **Vercel Postgres (SQL)** database.
- **Relational Mapping**: All scans are permanently linked to leads via `uid`.
- **Latency Handling**: The repos will switch from `async` JS functions to live SQL queries (`@vercel/postgres`).

### B. Environment Control
- **`MOCK_DB_MODE`**: This flag is flipped to `false`, activating the SQL driver instead of the in-memory fallback.
- **Encryption**: Data in transit is secured via HTTPS/TLS (Vercel default).

### C. Trust & Content Hardening
- **Methodology Page**: Final verification of regulatory citations (e.g., 16 CFR Part 425) against official government sources (ecfr.gov).
- **Clinical Tone**: Audit of all outreach mandates to ensure zero "AI fluff" (eliminating words like "seamless", "game-changing").

> [!IMPORTANT]
> **Deterministic Guarantee**: Even at scale, D-TUL will never use probabilistic scoring (LLM-based scores). Every result is an "if/else" logic gate derived from published statutory mandates.
