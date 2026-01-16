# Optimized Website Builder Template Usage

## 1. Quick Start
1.  **Clone Repo:** `git clone <template-url> my-new-site`
2.  **Install Deps:** `npm install`
3.  **Run Dev:** `npm run dev`

## 2. Agentic Workflow
This template includes 3 X-Agents to manage quality and deployment.

### Dry-Run (Validation)
Always run before PRs.
```bash
# Simulates the full pipeline
npm run validate-agents
```

### Apply Mode (Optimization)
To actually optimize assets:
```bash
# Requires explicit intent
npm run optimize
```

### Deployment
Deployment is gated. You must pass the **Deployment Gatekeeper**.
1.  Ensure `npm run validate-agents` passes.
2.  Push to `main`.
3.  CI will run the Gatekeeper.

## 3. Legacy Assets
*   Place raw images in `public/assets`.
*   Run optimization only when ready.
*   Do not commit large binaries to `src/`.
