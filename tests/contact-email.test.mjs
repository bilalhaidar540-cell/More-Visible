import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { sendContactEmail } from '../lib/contact-email.ts';

const args = { apiKey: 'test-key', from: 'site@example.com', to: 'owner@example.com', replyTo: 'client@example.com', text: 'Project details' };

test('sends to the owner with the visitor as reply-to', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = mock.fn(async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, [args.to]);
    assert.equal(body.reply_to, args.replyTo);
    assert.equal(body.text, args.text);
    assert.equal(options.headers.Authorization, 'Bearer test-key');
    return new Response('{}', { status: 200 });
  });
  try { assert.equal(await sendContactEmail(args), true); }
  finally { globalThis.fetch = original; }
});

test('provider errors and network failures do not report success', async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response('{}', { status: 500 });
    assert.equal(await sendContactEmail(args), false);
    globalThis.fetch = async () => { throw new Error('network failure'); };
    assert.equal(await sendContactEmail(args), false);
  } finally { globalThis.fetch = original; }
});
