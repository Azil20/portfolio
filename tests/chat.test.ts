// Run with: npm test
import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { POST } from '../api/chat.ts'
import { getAge } from '../src/data/profile.ts'
import { answerFromKnowledge } from '../src/services/knowledge.ts'

const realFetch = globalThis.fetch
afterEach(() => { globalThis.fetch = realFetch })

const ask = (body: unknown, origin = 'https://medazil.dev') =>
  POST(new Request('https://medazil.dev/api/chat', {
    method: 'POST',
    headers: { origin, host: 'medazil.dev', 'x-forwarded-host': 'medazil.dev' },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  }))

const hello = { messages: [{ text: 'Greeting', isBot: true }, { text: 'Hello', isBot: false }] }

test('rejects other sites and malformed input before calling the AI', async () => {
  process.env.AI_API_KEY = 'test'
  globalThis.fetch = () => assert.fail('must not call the AI')
  assert.equal((await ask(hello, 'https://evil.example')).status, 403)
  for (const bad of ['not json', {}, { messages: [] }, { messages: [{ text: 1, isBot: false }] },
    { messages: [{ text: 'x'.repeat(2001), isBot: false }] }, { messages: [{ text: 'only bot', isBot: true }] }]) {
    assert.equal((await ask(bad)).status, 400)
  }
})

test('falls through to the next model and never returns the key', async () => {
  process.env.AI_API_KEY = 'secret-key'
  let calls = 0
  globalThis.fetch = async (_url, init) => {
    calls++
    assert.equal(JSON.parse(String(init?.body)).contents[0].role, 'user')
    return calls === 1
      ? new Response('{}', { status: 429 })
      : Response.json({ candidates: [{ content: { parts: [{ text: 'thinking', thought: true }, { text: 'Hi!' }] } }] })
  }
  const text = await (await ask(hello)).text()
  assert.deepEqual(JSON.parse(text), { reply: 'Hi!' })
  assert.equal(calls, 2)
  assert.ok(!text.includes('secret-key'))
})

test('stops at once on a revoked key', async () => {
  process.env.AI_API_KEY = 'revoked'
  let calls = 0
  globalThis.fetch = async () => { calls++; return new Response('{}', { status: 403 }) }
  assert.equal((await ask(hello)).status, 502)
  assert.equal(calls, 1)
})

test('built-in answers match whole words in the right language', () => {
  assert.match(answerFromKnowledge('What machine learning language skills?', 'en'), /PyTorch/)
  assert.match(answerFromKnowledge('Quel âge a Mohamed ?', 'en'), /né le 10 juin 2004/)
  assert.match(answerFromKnowledge('Where does he live?', 'fr'), /lives in Rabat/)
  assert.match(answerFromKnowledge('Parle-moi de FraudGuard', 'fr'), /284 807/)
  assert.match(answerFromKnowledge('????', 'fr'), /Je suis Med/)
})

test('age changes on June 10', () => {
  assert.equal(getAge(new Date(2026, 5, 9)), 21)
  assert.equal(getAge(new Date(2026, 5, 10)), 22)
})
