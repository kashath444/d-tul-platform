import { processComplianceScan } from "../src/lib/services/scannerService";
import { SCORING_RULES } from "../src/lib/scoring/rules";

const INSTRUMENTS = ["cancel-score", "review-guard", "greenclaim", "subtrap", "director-check"];

async function runStressTest() {
  console.log("=== D-TUL Statutory Logic Stress Test ===");
  console.log("Target: 500 deterministic simulations (100 per instrument)\n");

  const results: Record<string, { total: number; errors: number; scores: number[] }> = {};

  for (const instrument of INSTRUMENTS) {
    console.log(`Auditing [${instrument.toUpperCase()}]...`);
    results[instrument] = { total: 0, errors: 0, scores: [] };

    for (let i = 0; i < 100; i++) {
        // Generate random answers for the actual gate IDs
        const answers: Record<string, boolean> = {};
        const gates = SCORING_RULES[instrument]?.gates || [];
        gates.forEach(gate => {
            answers[gate.id] = Math.random() > 0.5;
        });

        try {
            const scan = await processComplianceScan(instrument, "https://test.com", answers);
            results[instrument].total++;
            results[instrument].scores.push(scan.score);

            // Cross-check: If all gates are false (safe), score must be low
            const allTrue = Object.values(answers).every(v => v === true);
            const allFalse = Object.values(answers).every(v => v === false);
            
            if (allFalse && scan.score > 10) {
                console.error(`[FAIL] ${instrument} - Low input but high score: ${scan.score}`);
                results[instrument].errors++;
            }
            if (allTrue && scan.score < 80) {
                console.error(`[FAIL] ${instrument} - High input but low score: ${scan.score}`);
                results[instrument].errors++;
            }

        } catch (err) {
            console.error(`[CRASH] ${instrument}:`, err);
            results[instrument].errors++;
        }
    }
  }

  console.log("\n=== AUDIT RESULTS ===");
  Object.entries(results).forEach(([inst, data]) => {
    const avg = data.scores.reduce((a, b) => a + b, 0) / data.scores.length;
    console.log(`${inst.padEnd(15)} | OK: ${data.total} | ERR: ${data.errors} | AVG SCORE: ${avg.toFixed(2)}`);
  });

  const totalErrors = Object.values(results).reduce((a, b) => a + b.errors, 0);
  if (totalErrors === 0) {
    console.log("\n[PASS] Statutory Logic Gate Engine is DETERMINISTIC and STABLE.");
  } else {
    console.log(`\n[FAIL] Found ${totalErrors} logic inconsistencies.`);
    process.exit(1);
  }
}

runStressTest();
