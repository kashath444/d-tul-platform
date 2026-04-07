# Strategic Architecture Decision — Phase 5 Persistence

This document serves as the high-level dialogue for choosing the production-scale persistence engine for **D-TUL**. We are currently at a crossroads: **Traditional Relational Integrity (SQL)** vs. **Flexible JavaScript Mapping (NoSQL/Local-First)**.

---

## 1. Context & The "JS Mapping" Philosophy

In development, D-TUL utilizes **in-memory JavaScript Maps**. This provides two critical benefits:
1.  **Immediacy**: Zero latency for scoring and behavioral pulses.
2.  **Structural Sincerity**: The data structure in memory matches the TypeScript interfaces perfectly (No translation layer).

The USER has requested that we maintain this "JS Mapping" feel in live mode to enhance **Security and Deterministic Logic**.

---

## 2. Comparison Matrix: The Three Paths

| Feature | Option A: Relational (SQL) | Option B: Document (NoSQL/JS) | Option C: Local-First (IndexedDB) |
|---|---|---|---|
| **Tech Example** | Vercel Postgres / Neon | Upstash Redis / MongoDB | Browser IndexedDB |
| **Logic Feel** | Tables & Rows (Rigid) | **JS Maps/Objects (Fluid)** | **JS Maps/Objects (Fluid)** |
| **Security Risk** | SQL Injection (Medium) | Injection-Resistant (High) | **Device-Locked (Highest)** |
| **Privacy State** | Server-Managed | Server-Managed | **Binary Isolation (Aristotle v5)** |
| **Outreach** | Native Support | Native Support | Needs "Bridge" (User-Triggered) |
| **Cost Scale** | Tiered ($) | Tiered ($) | **$0 (Client Compute)** |

---

## 3. Deep Dive into the Options

### A. The Relational Path (SQL)
This is the "standard" SaaS approach. It is optimized for relationships (e.g., *this* lead has *these* 5 scans).
- **Pros**: Robust, massive volume support, excellent for reporting.
- **Cons**: Requires "Object-Relational Mapping" (ORM). The JS Map has to be converted into rows. This adds a layer of "translation complexity."

### B. The Document Path (NoSQL/JSON) — *The "JS-First" Server*
This is the most modern approach for JS-first apps. We store the data as **JSON Blobs**.
- **Pros**: The "Database" is literally a persistent collection of JS Maps. No translation layer.
- **Cons**: Harder to run complex cross-scan analytics compared to SQL.
- **Security Check**: We can **encrypt the JSON blob** before sending it to the database, ensuring that even if the DB is breached, the data is unreadable without the App's Master Key.

### C. The Local-First Path — *True Aristotle v5*
This path follows the "Binary Isolation" rule to its logical conclusion. The data **never leaves the browser**.
- **Pros**: 100% Privacy. Zero server-side risk. Zero cost.
- **Cons**: If the user clears their browser cache or loses their phone, the data is gone forever. **Outreach is difficult** because the server cannot "see" the leads to perform background actions.

---

## 4. Key Constraints for Global Scale

To make an informed choice, we must weigh these requirements:

1.  **Outreach Mandate**: If the system needs to send automated emails or monitor exposure in the background, **some data must live on a server (Option A or B)**.
2.  **Clinical Auditability**: To maintain the "Clinical Precision" brand, every scan result must be traceable to a timestamp and a jurisdiction.
3.  **User Friction**: Do we want users to "Log In"? If not, Option C (Local) is great until they switch devices.

---

## 5. The "Aristotle Hybrid" Proposal (Audit & Revised)

Based on your requirement for **0 cost** and a scale of **~1000 users / week**, we have audited your "JS-only" idea against the "Hybrid" model.

### Audit of your Idea: Storing Everything in JS Form
- **Verdict**: **Highly Viable** for your current scale.
- **Pros**: Zero "Object-Relational Mapping" complexity. You save a JS object, you get a JS object. It is the fastest path to launch.
- **Cons**: As soon as you want to answer questions like *"What is the total statutory exposure we've detected across all UK users?"*, a pure JS/NoSQL store becomes a nightmare to query. You have to "map-reduce" through every single file/object.

### The Recommendation: "Postgres-as-JSON" (The Best of Both)
Since we are already using **Auth.js + Postgres** for $0 identity management, we can use Postgres as a **Hybrid engine**.
1.  **Relational Columns**: We store `email`, `user_id`, and `last_login` as standard SQL columns.
2.  **JSONB Columns**: We store the entire **Assessment Result** and **Interaction Signal** as a single `JSONB` column. 

> [!TIP]
> **Why this wins**: It feels like JS Mapping to the developer (you just dump the object into the column), but it allows the "Simple Processing" of SQL (Postgres can query *inside* the JSON very fast). This is the absolute "Best of both" for a starting SaaS.

---

## 6. Mandatory Authentication Protocol (The "Wall")

We will implement the **"Hook & Lock"** strategy:
1.  **Hook**: User lands on an Instrument (e.g., Cancel-Score) and can answer **Step 1** (e.g., "Do you have a subscription?"). 
2.  **Lock**: Before they can proceed to Step 2, a high-fidelity modal appears: 
    - *Copy*: "Clinical Identity required to map statutory exposure. Authenticate to proceed."
3.  **Auth**: User logs in via **Auth.js** (Google or Email).
4.  **Resumption**: The system automatically associates their Step 1 answer with their new Identity and resumes the assessment.

---

## 7. Strategic Audit: Identifying Non-Logged Users

You mentioned identifying non-login users. Our current `tracker.ts` uses **Fingerprinting Interaction Points** to achieve this:

- **The Method**: Even before login, we generate a unique `sid` (Session ID) based on the user's browser, hardware, and screen resolution.
- **The Mapping**:
    - Anonymous interactions are stored with the `sid`.
    - Once the user logs in, we run a **"Promotion Query"** that finds all interaction signals matching that `sid` and maps them to the new `UID` (Email).
- **The Advantage**: You never lose data. You see exactly what they did *before* they decided to trust you with their login.

---

## USER INPUT REQUIRED

1.  **Auth Strategy**: Since we are prioritizing **0 cost**, we will use the **Postgres Adapter for Auth.js**. This keeps everything in one database. 
2.  **Next Step**: Should I begin the **"Aristotle Identity"** branch, implementing the Auth.js Login Wall and the `JSONB` Hybrid Repository?

