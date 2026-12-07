const express = require('express');
const { getClaimStatus } = require('../handlers/claimsStatus');

const router = express.Router();

/**
 * GET /api/v1/claims/status?claimId=
 * Query-param variant (handy for quick curl demos).
 * Registered before the path-param route so "status" is not treated as a claimId.
 */
router.get('/status', (req, res) => {
  const result = getClaimStatus(
    typeof req.query.claimId === 'string' ? req.query.claimId : undefined
  );
  res.status(result.statusCode).json(result.body);
});

/**
 * GET /api/v1/claims/:claimId/status
 * Sample claims-status lookup — fictional demo data only.
 */
router.get('/:claimId/status', (req, res) => {
  const result = getClaimStatus(req.params.claimId);
  res.status(result.statusCode).json(result.body);
});

module.exports = router;
