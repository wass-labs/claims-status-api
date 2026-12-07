/** In-memory sample claims — clearly fictional, no PHI. */
/** @type {import('../models/claim').ClaimRecord[]} */
const SAMPLE_CLAIMS = [
  {
    claimId: 'CLM-10001',
    memberId: 'MBR-DEMO-001',
    status: 'PAID',
    serviceDate: '2025-11-02',
    billedAmountCents: 12500,
  },
  {
    claimId: 'CLM-10002',
    memberId: 'MBR-DEMO-002',
    status: 'IN_REVIEW',
    serviceDate: '2025-12-01',
    billedAmountCents: 48200,
  },
  {
    claimId: 'CLM-10003',
    memberId: 'MBR-DEMO-003',
    status: 'DENIED',
    serviceDate: '2025-10-18',
    billedAmountCents: 9900,
    denialReasonCode: 'DUPLICATE_CLAIM',
  },
  {
    claimId: 'CLM-10004',
    memberId: 'MBR-DEMO-001',
    status: 'PENDING',
    serviceDate: '2025-12-15',
    billedAmountCents: 21000,
  },
];

module.exports = { SAMPLE_CLAIMS };
