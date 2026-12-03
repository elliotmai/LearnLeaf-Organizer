import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profileFrom } from '../src/userProfile.js';

const fbUser = { uid: 'u1', email: 'a@example.com' };

test('uses the profile document when it was read', () => {
  const p = profileFrom(fbUser, { name: 'Ann', timeFormat: '24h' }, { id: 'u1', name: 'Old' });
  assert.equal(p.name, 'Ann');
  assert.equal(p.timeFormat, '24h');
  assert.equal(p.dateFormat, 'MM/DD/YYYY');
});

test('a missing document gives defaults, not the saved copy', () => {
  const p = profileFrom(fbUser, {}, { id: 'u1', name: 'Old' });
  assert.equal(p.name, '');
  assert.equal(p.id, 'u1');
});

test('a failed read keeps the person signed in with the saved copy', () => {
  const p = profileFrom(fbUser, null, { id: 'u1', name: 'Ann', dateFormat: 'DD/MM/YYYY' });
  assert.equal(p.id, 'u1');
  assert.equal(p.name, 'Ann');
  assert.equal(p.dateFormat, 'DD/MM/YYYY');
});

test("a failed read never borrows someone else's saved copy", () => {
  const p = profileFrom(fbUser, null, { id: 'someone-else', name: 'Bob' });
  assert.equal(p.id, 'u1');
  assert.equal(p.name, '');
  assert.equal(p.email, 'a@example.com');
});
