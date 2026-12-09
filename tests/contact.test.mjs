// Run against a running server: node --test tests/contact.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';

const url = `${process.env.TEST_BASE_URL || 'http://localhost:3000'}/api/contact`;
const valid = { name: 'Jane Doe', email: 'jane@example.com', service: 'SEO', message: 'A website project description', consent: true };
async function post(body) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
}

test('valid enquiry fails safely when email is not configured', async () => {
  const response = await post(JSON.stringify(valid));
  assert.equal(response.status, 503);
  assert.match((await response.json()).message, /email us directly/i);
});

test('malformed JSON and non-object bodies are rejected', async () => {
  for (const body of ['{', 'null', '[]', '"hello"']) {
    const response = await post(body);
    assert.equal(response.status, 400, body);
  }
});

test('invalid field types and missing consent do not cause server errors or pass validation', async () => {
  for (const patch of [{ name: 123 }, { email: {} }, { message: [] }, { service: '  ' }, { consent: 'false' }, { consent: false }, { phone: 123 }, { company: {} }, { budget: [] }]) {
    const response = await post(JSON.stringify({ ...valid, ...patch }));
    assert.equal(response.status, 422, JSON.stringify(patch));
    assert.equal((await response.json()).ok, false);
  }
});


test('honeypot, oversized and invalid optional fields are rejected', async () => {
  const bot = await post(JSON.stringify({ ...valid, website: 'spam.example' }));
  assert.equal(bot.status, 422);
  const large = await post(JSON.stringify({ ...valid, message: 'x'.repeat(20000) }));
  assert.equal(large.status, 413);
  const subject = await post(JSON.stringify({ ...valid, subject: {} }));
  assert.equal(subject.status, 422);
});
