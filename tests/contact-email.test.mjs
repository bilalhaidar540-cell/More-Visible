import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { formatContactEmail, sendContactEmail } from '../lib/contact-email.ts';
import { allowContactAttempt } from '../lib/contact-rate-limit.ts';

const details = { name: 'Jane <Doe>', email: 'client@example.com', phone: '+1 123 456 7890', company: 'Example Co', service: 'SEO', budget: 'Project', subject: 'New <project>', message: 'First line\n<script>alert("x")</script>', submittedAt: '2026-12-09T12:00:00.000Z' };
const content = formatContactEmail(details);
const args = { apiKey: 'test-key', from: 'site@example.com', to: 'owner@example.com', replyTo: details.email, ...content };

test('formats all enquiry details and safely escapes HTML', () => {
  for (const value of [details.name, details.email, details.phone, details.company, details.service, details.budget, details.subject, details.message, details.submittedAt]) assert.ok(content.text.includes(value));
  assert.match(content.html, /Jane &lt;Doe&gt;/);
  assert.match(content.html, /&lt;script&gt;/);
  assert.doesNotMatch(content.html, /<script>/);
});

test('sends to the owner with visitor reply-to and requires provider acceptance ID', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = mock.fn(async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, [args.to]);
    assert.equal(body.reply_to, args.replyTo);
    assert.equal(body.text, args.text);
    assert.equal(body.html, args.html);
    assert.equal(options.headers.Authorization, 'Bearer test-key');
    return Response.json({ id: 'accepted-test-id' });
  });
  try { assert.equal(await sendContactEmail(args), true); }
  finally { globalThis.fetch = original; }
});

test('provider errors, malformed acceptance and network failures do not report success', async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response('{}', { status: 500 });
    assert.equal(await sendContactEmail(args), false);
    globalThis.fetch = async () => Response.json({});
    assert.equal(await sendContactEmail(args), false);
    globalThis.fetch = async () => { throw new Error('network failure'); };
    assert.equal(await sendContactEmail(args), false);
  } finally { globalThis.fetch = original; }
});

test('rate limit rejects excess attempts and resets after the window', () => {
  for (let i = 0; i < 5; i++) assert.equal(allowContactAttempt('test-ip', 1000), true);
  assert.equal(allowContactAttempt('test-ip', 1000), false);
  assert.equal(allowContactAttempt('test-ip', 601001), true);
});
