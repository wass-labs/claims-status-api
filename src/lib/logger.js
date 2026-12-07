/**
 * Minimal structured logger with HIPAA-aware hygiene for demos.
 * Never log raw member identifiers, claim payloads, or auth tokens.
 */

/**
 * @param {'info' | 'warn' | 'error'} level
 * @param {string} message
 * @param {Record<string, unknown>} [meta]
 */
function log(level, message, meta = {}) {
  const safe = sanitize(meta);
  const line = JSON.stringify({
    level,
    message,
    ...safe,
    ts: new Date().toISOString(),
  });
  // eslint-disable-next-line no-console
  console[level === 'error' ? 'error' : level === 'warn' ? 'warn' : 'log'](line);
}

/**
 * @param {Record<string, unknown>} meta
 */
function sanitize(meta) {
  const blocked = new Set([
    'memberId',
    'ssn',
    'dob',
    'authorization',
    'token',
    'password',
    'phi',
  ]);
  /** @type {Record<string, unknown>} */
  const out = {};
  for (const [key, value] of Object.entries(meta)) {
    if (blocked.has(key.toLowerCase()) || blocked.has(key)) {
      out[key] = '[REDACTED]';
      continue;
    }
    out[key] = value;
  }
  return out;
}

module.exports = { log, sanitize };
