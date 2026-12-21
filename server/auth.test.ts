import test from 'node:test';
import assert from 'node:assert/strict';
import { signAuthToken, verifyAuthToken } from './auth';

test('signAuthToken and verifyAuthToken use trimmed SESSION_SECRET dynamically', () => {
  const previous = process.env.SESSION_SECRET;
  try {
    process.env.SESSION_SECRET = '  shared-serverless-secret-key-123456  ';
    const token = signAuthToken({
      userId: 'u-teacher-1',
      role: 'teacher',
      displayName: 'Ibu Sari Kusuma, S.Pd.',
    });

    // Simulate another instance with the same secret without extra whitespace
    process.env.SESSION_SECRET = 'shared-serverless-secret-key-123456';
    const verified = verifyAuthToken(token);
    assert.ok(verified);
    assert.equal(verified.userId, 'u-teacher-1');
    assert.equal(verified.role, 'teacher');

    // Simulate a different secret rejecting the token
    process.env.SESSION_SECRET = 'different-instance-secret-999999';
    assert.equal(verifyAuthToken(token), null);
  } finally {
    if (previous === undefined) delete process.env.SESSION_SECRET;
    else process.env.SESSION_SECRET = previous;
  }
});

test('verifyAuthToken rejects tampered and expired tokens', () => {
  const previous = process.env.SESSION_SECRET;
  try {
    process.env.SESSION_SECRET = 'unit-test-session-secret-abcdef';
    const token = signAuthToken(
      { userId: 'u1', role: 'teacher', displayName: 'Guru' },
      -1,
    );
    assert.equal(verifyAuthToken(token), null);
    assert.equal(verifyAuthToken('bad.token'), null);
    assert.equal(verifyAuthToken(''), null);
  } finally {
    if (previous === undefined) delete process.env.SESSION_SECRET;
    else process.env.SESSION_SECRET = previous;
  }
});
