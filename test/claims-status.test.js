const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { createApp } = require('../src/app');
const { getClaimStatus } = require('../src/handlers/claimsStatus');

describe('claims-status API (happy path)', () => {
  const app = createApp();

  it('returns 200 for a known sample claim', async () => {
    const res = await request(app).get('/api/v1/claims/CLM-10001/status');
    assert.equal(res.status, 200);
    assert.equal(res.body.claimId, 'CLM-10001');
    assert.equal(res.body.status, 'PAID');
    assert.equal(typeof res.body.retrievedAt, 'string');
    assert.equal(res.body.memberId, undefined, 'response must not leak memberId');
  });

  it('returns 404 for an unknown claim id', async () => {
    const res = await request(app).get('/api/v1/claims/CLM-99999/status');
    assert.equal(res.status, 404);
    assert.equal(res.body.code, 'CLAIM_NOT_FOUND');
  });

  it('returns 400 when claimId is missing on query endpoint', async () => {
    const res = await request(app).get('/api/v1/claims/status');
    assert.equal(res.status, 400);
    assert.equal(res.body.code, 'MISSING_CLAIM_ID');
  });

  it('health check responds', async () => {
    const res = await request(app).get('/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
  });
});

describe('claims-status handler unit', () => {
  it('includes denialReasonCode when present', () => {
    const result = getClaimStatus('CLM-10003');
    assert.equal(result.statusCode, 200);
    assert.equal(result.body.denialReasonCode, 'DUPLICATE_CLAIM');
  });
});
