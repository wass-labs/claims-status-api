# claims-status-api

Small **fictional** payer-style **claims-status** API for Cursor Field Engineer live demos.

> Not affiliated with Humana or any real payer. Sample data only — no PHI, no real plan logic.

**Clone**

```bash
git clone https://github.com/wass-labs/claims-status-api.git
cd claims-status-api
npm install
```

## Why this repo

- Cold-knowable Node/Express service (routes → handlers → models → tests)
- Multi-file agent edits finish in ~6–8 minutes
- `.cursor/rules` model enterprise-plausible DevEx standards
- `legacy/` holds synthetic COBOL/VB6 fodder for honest modernization demos
- One **toggleable** intentional failing test for Scenario A

## Run

```bash
npm start
# GET http://localhost:3000/health
# GET http://localhost:3000/api/v1/claims/CLM-10001/status
```

## Test / Scenario A toggle

| Command | Behavior |
|---------|----------|
| `npm test` | Green suite (intentional fail **skipped**) |
| `npm run test:scenario-a` | Enables staged failing validation tests (`DEMO_INTENTIONAL_FAIL=1`) |
| `npm run test:clean` | Force-skip intentional fail (`SKIP_INTENTIONAL_FAIL=1`) |

**Night-before:** run `npm run test:scenario-a` once so you see red. Leave the shell ready; during the panel, start from red (or re-run) then let the agent add validation.

Staged expectation: `claimId` must match `CLM-#####`; invalid ids → `400` + `code: INVALID_CLAIM_ID`. Handler does **not** enforce that yet (demo gap).

## API (sample)

`GET /api/v1/claims/:claimId/status`

Success `200`:

```json
{
  "claimId": "CLM-10001",
  "status": "PAID",
  "serviceDate": "2025-11-02",
  "billedAmountCents": 12500,
  "retrievedAt": "2025-12-07T00:00:00.000Z"
}
```

Errors: `MISSING_CLAIM_ID` (400), `CLAIM_NOT_FOUND` (404); after Scenario A fix also `INVALID_CLAIM_ID` (400).

Responses omit `memberId` on purpose (logging/response hygiene).

## Rehearse Scenario A (default — agentic multi-file)

1. Open repo in **Cursor IDE** (Agent/Chat visible).
2. Show tree: `src/routes`, `src/handlers`, `src/models`, `test/`, `.cursor/rules`.
3. Terminal: `npm run test:scenario-a` → show red.
4. Paste prompt:

```text
Add input validation to the claims-status endpoint so claimId must match CLM-#####.
Update the handler, types/models comments, and tests. Return 400 with code INVALID_CLAIM_ID on bad ids.
Keep the PR small. Do not add secrets. Follow repo rules.
```

5. Walk the multi-file diff with the panel (review posture).
6. Re-run `npm run test:scenario-a` (or `npm test` after removing the skip need) → green.
7. Point at `.cursor/rules` — “DevEx encodes the bar so every BU doesn’t invent prompt folklore.”

**What to say:** Copilot is strong at the cursor; this is a delivery-shaped task across files that leaves a reviewable PR.

## Rehearse Scenario B (rules / Copilot contrast)

1. Open `.cursor/rules/` — read **no-secrets** + **tests-with-behavior** aloud.
2. Ask: `Where is auth or logging hygiene enforced for this API?` (use @codebase / repo context) → land on `src/lib/logger.js` + rules.
3. Optionally glance Cursor privacy/admin docs in a browser tab.
4. Optional 2-min punch of Scenario A if time.

## Rehearse Scenario C (legacy — honest assist)

1. Open `legacy/sample_cobol_style.cob` — label **synthetic sample**.
2. Paste:

```text
Explain what this program does, list business rules you can infer, and call out risks if we wrap it with a modern API. This is a synthetic sample, not production code.
```

3. Follow-up:

```text
Draft a strangler-facade interface in modern JavaScript for claim status lookup plus a characterization test outline. Do not claim functional equivalence without tests.
```

4. Frame output as **documentation + scaffold**, not a migration certificate.

## Privacy notes

- `.cursorignore` excludes `node_modules` and noise so agent context stays on source/rules.
- No real secrets; `.env.example` is placeholders only.
- Do not screenshare personal email, other private repos, or PHI.
- For the panel: stay in the **Cursor IDE** on this repo — do not run the live meeting from a Cursor Project.

## License

MIT — demo harness.
