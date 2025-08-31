import { describe, it, before, after, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { createApp } from '../src/app.js'
import { startTestDatabase, stopTestDatabase, resetDatabase } from './helpers/setup-test-db.js'

const app = createApp()

async function registerTokenAndProject() {
  const reg = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Owner', email: 'o@example.com', password: 'secret1' })
    .expect(201)
  const token = reg.body.token
  const proj = await request(app)
    .post('/api/projects')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'P1' })
    .expect(201)
  return { token, projectId: proj.body.id }
}

describe('Tasks API', () => {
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

  it('creates and lists tasks under a project', async () => {
    const { token, projectId } = await registerTokenAndProject()

    const created = await request(app)
      .post(`/api/projects/${projectId}/tasks`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'T1' })
      .expect(201)

    const list = await request(app)
      .get(`/api/projects/${projectId}/tasks`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200)

    assert.equal(list.body.length, 1)
    assert.equal(list.body[0].title, 'T1')

    const updated = await request(app)
      .patch(`/api/tasks/${created.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'in_progress' })
      .expect(200)
    assert.equal(updated.body.status, 'in_progress')

    await request(app)
      .delete(`/api/tasks/${created.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)
  })
})
