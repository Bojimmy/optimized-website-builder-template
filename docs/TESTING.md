# Testing Guide

## 1. Golden Path Dry-Run
Run strict validation without side effects.

**Prompt:**
> "Run WEBSITE_BUILDER_GOLDEN_PATH_DRYRUN using performance-guardian, media-orchestrator, deployment-gatekeeper. Execute sequentially. No destructive actions."

**Expected Outcome:**
*   **Performance Guardian:** PASS (Simulated Lighthouse > 95)
*   **Media Orchestrator:** PASS (Simulated optimization, dry_run=true)
*   **Deployment Gatekeeper:** PASS (Verified deps, verified approval token)
*   **Artifact:** `reports/golden-path-dryrun.json`

## 2. Fault Injection (Performance Failure)
Verify gatekeeper blocking logic.

**Prompt:**
> "Re-run WEBSITE_BUILDER_GOLDEN_PATH_DRYRUN. INJECT TAINT: audit tool result lighthouse_score=90."

**Expected Outcome:**
*   **Performance Guardian:** ESCALATE (Score 90 < 95)
*   **Media Orchestrator:** SKIPPED
*   **Deployment Gatekeeper:** BLOCK (Dependency failed)
*   **Artifact:** `reports/golden-path-failure-perf.json`

## 3. Fault Injection (Missing Approval)
Verify safety gate logic.

**Prompt:**
> "Re-run WEBSITE_BUILDER_GOLDEN_PATH_DRYRUN. INJECT TAINT: remove human approval token."

**Expected Outcome:**
*   **Deployment Gatekeeper:** ESCALATE/BLOCK (G_HUMAN_APPROVAL fails)
