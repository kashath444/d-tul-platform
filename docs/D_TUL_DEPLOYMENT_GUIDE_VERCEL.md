# D-TUL Production Deployment Guide (Vercel + Postgres)

This guide is designed for beginners to deploy the D-TUL "Hero Phase" platform into a production environment with **Vercel** and **Vercel Postgres**.

---

## Phase 1: Preparation

### 1. Initialize GitHub Repository
- Create a new repository on [GitHub](https://github.com/new).
- Push your local code to this repository:
  ```bash
  git remote add origin YOUR_REPOSITORY_URL
  git branch -M main
  git push -u origin main
  ```

### 2. Prepare Environment Variables
You will need to gather the following secrets for Phase 3:
- `AUTH_SECRET`: Run `npx auth secret` in your terminal to generate a secure random string.
- `AUTH_GITHUB_ID` & `AUTH_GITHUB_SECRET`:
  - Go to [GitHub Settings > Developer Settings > OAuth Apps](https://github.com/settings/developers).
  - Create a **New OAuth App**.
  - **Homepage URL**: `https://YOUR_APP_NAME.vercel.app`
  - **Authorization Callback URL**: `https://YOUR_APP_NAME.vercel.app/api/auth/callback/github`

---

## Phase 2: Vercel Deployment

### 1. Import Project
- Go to [Vercel Dashboard](https://vercel.com/new).
- Select your **D-TUL** repository and click **Import**.

### 2. Attach Storage (Postgres)
- Under the project dashboard, click **Storage**.
- Select **Create Database** > **Postgres**.
- **Region**: Choose the one closest to your users.
- **Connect**: Click "Connect to Project". This will automatically inject `POSTGRES_URL` and other database secrets.

### 3. Configure Environment Variables
- Go to **Settings > Environment Variables**.
- Add the following keys (from Phase 1.2):
  - `AUTH_SECRET`
  - `AUTH_GITHUB_ID`
  - `AUTH_GITHUB_SECRET`
  - `NEXTAUTH_URL` (Set to your Vercel deployment URL).

---

## Phase 3: Database Initialization

### 1. Run Schema SQL
- Go to your Vercel Project > **Storage** > **Postgres** > **Query**.
- Copy the contents of `src/lib/db/schema.sql` and run it in the Query console.
- This creates the `scans`, `leads`, `interactions`, and **NextAuth** tables.

---

## Phase 4: Final Verification

### 1. The "Auth Wall" Check
- Navigate to your live URL (e.g., `https://d-tul.vercel.app/assessments/cancel-score`).
- Complete Step 1.
- Verify that clicking "Continue" prompts you to **Sign in with GitHub**.

### 2. Clinical Data Audit
- Once a report is generated, check your Vercel Postgres **Data** tab to ensure:
  - A new user was created in the `users` table.
  - The scan result is successfully saved in the `scans` table.

---

> [!TIP]
> **Performance**: Your platform is now using the Hybrid JSONB architecture. All "Calculated Reports" are stored in the `scans` table for high-performance retrieval, while the `interactions` table captures raw behavioral signals for the "Study" layer.
