/**
 * Scenario A staged failure.
 *
 * Toggle:
 *   - ON  (demo default for rehearsal): DEMO_INTENTIONAL_FAIL=1
 *     npm run test:scenario-a
 *   - OFF (green suite): SKIP_INTENTIONAL_FAIL=1 or omit DEMO_INTENTIONAL_FAIL
 *     npm test
 *     npm run test:clean
 *
 * This test expects format validation that the handler does not yet enforce.
 * Live prompt: add validation across handler, types, and tests.
 */

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { createApp } = require('../src/app');

const enabled =
  process.env.DEMO_INTENTIONAL_FAIL === '1' &&
  process.env.SKIP_INTENTIONAL_FAIL !== '1';

const suite = enabled ? describe : describe.skip;

suite('Scenario A — intentional failing validation (staged)', () => {
  const app = createApp();

  it('rejects claimIds that do not match CLM-#####', async () => {
    const res = await request(app).get('/api/v1/claims/not-a-claim-id/status');
    assert.equal(
      res.status,
      400,
      'Expected 400 once claimId format validation exists (DEMO GAP)'
    );
    assert.equal(res.body.code, 'INVALID_CLAIM_ID');
  });

  it('rejects claimIds with wrong prefix', async () => {
    const res = await request(app).get('/api/v1/claims/XX-12345/status');
    assert.equal(res.status, 400);
    assert.equal(res.body.code, 'INVALID_CLAIM_ID');
  });
});
