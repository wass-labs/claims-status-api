/**
 * Sample claim types for the demo API.
 * Fictional payer-style shapes — not real plan or claims schemas.
 */

/** @typedef {'PENDING' | 'IN_REVIEW' | 'PAID' | 'DENIED'} ClaimStatus */

/**
 * @typedef {object} ClaimRecord
 * @property {string} claimId
 * @property {string} memberId
 * @property {ClaimStatus} status
 * @property {string} serviceDate ISO date (YYYY-MM-DD)
 * @property {number} billedAmountCents
 * @property {string} [denialReasonCode]
 */

/**
 * @typedef {object} ClaimStatusResponse
 * @property {string} claimId
 * @property {ClaimStatus} status
 * @property {string} serviceDate
 * @property {number} billedAmountCents
 * @property {string} [denialReasonCode]
 * @property {string} retrievedAt ISO timestamp
 */

module.exports = {};
