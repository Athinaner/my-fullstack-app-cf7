import { describe, it, before, after, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { createApp } from '../src/app.js'
import { startTestDatabase, stopTestDatabase, resetDatabase } from './helpers/setup-test-db.js'

const app = createApp()

describe('Auth API', () => {
  before(async () => {
    process.env.JWT_SECRET = 'testsecret'
    await startTestDatabase()
  })
  after(async () => {
    await stopTestDatabase()
  })
  beforeEach(async () => {
    await resetDatabase()
  })

  it('registers a user and returns token', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Tester', email: 't@example.com', password: 'secret1' })
      .expect(201)

    assert.ok(res.body.token)
    assert.equal(res.body.user.email, 't@example.com')
  })

  it('logs in existing user and returns token', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ name: 'Tester', email: 't@example.com', password: 'secret1' })
      .expect(201)

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 't@example.com', password: 'secret1' })
      .expect(200)

    assert.ok(res.body.token)
  })

  it('returns current user with /me', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Tester', email: 't@example.com', password: 'secret1' })
      .expect(201)

    const token = reg.body.token
    const me = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`).expect(200)
    assert.ok(me.body.user.id)
  })
})
