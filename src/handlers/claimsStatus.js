const { SAMPLE_CLAIMS } = require('../data/sampleClaims');
const { log } = require('../lib/logger');

/**
 * Look up a sample claim by id.
 * Intentionally minimal validation — Scenario A demo asks the agent to harden this.
 *
 * @param {string | undefined} claimId
 * @returns {{ statusCode: number, body: Record<string, unknown> }}
 */
function getClaimStatus(claimId) {
  if (claimId === undefined || claimId === null || String(claimId).trim() === '') {
    log('warn', 'claims_status_missing_id');
    return {
      statusCode: 400,
      body: { error: 'claimId is required', code: 'MISSING_CLAIM_ID' },
    };
  }

  const id = String(claimId).trim();

  // DEMO GAP (Scenario A): no format validation for claimId (e.g. CLM-#####).
  // Agent prompt should add validation + tests across handler/types/tests.

  const claim = SAMPLE_CLAIMS.find((c) => c.claimId === id);
  if (!claim) {
    log('info', 'claims_status_not_found', { claimIdLength: id.length });
    return {
      statusCode: 404,
      body: { error: 'Claim not found', code: 'CLAIM_NOT_FOUND' },
    };
  }

  log('info', 'claims_status_ok', { status: claim.status });

  /** @type {import('../models/claim').ClaimStatusResponse} */
  const body = {
    claimId: claim.claimId,
    status: claim.status,
    serviceDate: claim.serviceDate,
    billedAmountCents: claim.billedAmountCents,
    retrievedAt: new Date().toISOString(),
  };
  if (claim.denialReasonCode) {
    body.denialReasonCode = claim.denialReasonCode;
  }

  return { statusCode: 200, body };
}

module.exports = { getClaimStatus };
