import assert from 'node:assert/strict';
import { test } from 'node:test';
import plugin from './server.js';
import { setupPlugin } from './server.testutil.js';

test('GET /hello greets with the saved setting', async () => {
  const { call } = setupPlugin(plugin, { greeting: 'Hi' });
  assert.deepEqual(await call('GET /hello'), { message: 'Hi from test' });
});

test('GET /hello has a fallback greeting', async () => {
  const { call } = setupPlugin(plugin);
  assert.deepEqual(await call('GET /hello'), { message: 'Hello from test' });
});
