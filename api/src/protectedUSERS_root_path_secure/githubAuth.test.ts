import assert from 'node:assert/strict';
import test from 'node:test';
import {
  hashSessionToken,
  isAllowedGitHubLogin,
  isValidOAuthState,
  resolveFrontendUrl,
} from './githubAuth.js';

test('OAuth state must match the browser cookie exactly', () => {
  const state = 'a'.repeat(64);
  assert.equal(isValidOAuthState(state, state), true);
  assert.equal(isValidOAuthState(state, 'b'.repeat(64)), false);
  assert.equal(isValidOAuthState(null, state), false);
  assert.equal(isValidOAuthState(state, null), false);
});

test('session tokens are stored as deterministic SHA-256 hashes, not raw values', () => {
  const token = 'private-session-token';
  const hash = hashSessionToken(token);
  assert.equal(hash, hashSessionToken(token));
  assert.equal(hash.length, 64);
  assert.notEqual(hash, token);
});

test('OAuth frontend selection only accepts configured origins', () => {
  const parent = new URL('https://khadijachahmoud.github.io');
  const son = new URL('https://khadijason.github.io');
  const allowedFrontends = [parent, son];

  assert.equal(resolveFrontendUrl(null, allowedFrontends, parent), parent);
  assert.equal(resolveFrontendUrl(son.origin, allowedFrontends, parent), son);
  assert.equal(resolveFrontendUrl('https://attacker.example', allowedFrontends, parent), null);
  assert.equal(resolveFrontendUrl(`${son.origin}/path`, allowedFrontends, parent), null);
});

test('all family GitHub accounts are accepted', () => {
  assert.equal(isAllowedGitHubLogin('KhadijaDaughter'), true);
  assert.equal(isAllowedGitHubLogin('KhadijaSon'), true);
  assert.equal(isAllowedGitHubLogin('KhadijaChahmoud'), true);
  assert.equal(isAllowedGitHubLogin('somebody-else'), false);
});
