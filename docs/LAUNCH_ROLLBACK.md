# Launch & Rollback Runbook (D-TUL)

## The Golden Rule of Deployment
**Deployments are not the end of the job. Monitoring is.**
If the deployment crashes, we do **not** frantically write a hotfix PR. We immediately rollback or kill the feature flag.

---

## 1. Pre-Flight Checklist (Manual Verification)

Before pushing the `main` branch or running `vercel deploy --prod`:

### Local Performance Verification
1. Run `npm run build` locally.
2. Ensure the "First Load JS" (bundle size) printed in the console is **under 200 KB** for every route. If there are red warnings, **STOP**.
3. Run `npm run start` (production environment simulated locally).
4. Browse the website. Specifically, submit a Mock form to ensure it writes to the in-memory store without failing.

### Feature Flags Audit
1. Open `src/lib/flags.ts`.
2. Confirm that `FORCE_CRASH_MODE` is disabled by default for production environments.

---

## 2. Testing the Rollback Drill

If the Vercel production deployment completely fails, here is how you perform a 10-second rollback:

1. **Log in to Vercel Dashboard.**
2. Navigate to the **D-TUL** project.
3. Go to the **Deployments** tab.
4. Locate the **previous successful deployment** (it will have a green `Ready` badge).
5. Click the three dots `(...)` next to it.
6. Select **"Promote to Production"** or **"Rollback"**.
   - *This takes fewer than 5 seconds to take effect. DNS routes instantly to the old build.*

### Practice Drill (Do this right now):
1. Deploy your current branch to a Vercel preview URL.
2. Purposely break the code (e.g., throw an error in `page.tsx`).
3. Deploy again. Wait for it to fail on the preview URL.
4. Manually go into Vercel and restore the previous successful preview deployment.
5. Confirm it restored properly. 

---

## 3. Manually Testing the Error Boundaries

You must verify that the website will not display a raw stack trace to a user.

1. Start your local server (`npm run dev`).
2. Open your `.env.local` file (create it if missing) and set:
   `NEXT_PUBLIC_FLAG_FORCE_CRASH=true`
3. Restart the server.
4. Try to submit a mock scan.
5. **Expected Outcome:** You should NOT see a raw stack trace. You should see a highly polished UI component saying "System Interruption" with an "Attempt Recovery" button.
6. **If you see a white screen:** The `error.tsx` barrier failed. Do not deploy.

## 4. Emergency Kill Switch (Database Outage)

If Vercel Postgres or the external Database completely goes offline, the website will experience 100% submission failure.
**Action Plan:**
1. Do not rollback the code.
2. Go to Vercel Dashboard -> Project Settings -> Environment Variables.
3. Find `NEXT_PUBLIC_FLAG_MOCK_DB`.
4. Set it to `true`.
5. Redeploy instantly without code changes. The site will pivot exclusively to the In-Memory mock store, perfectly hiding the DB downtime from users until it is fixed.
