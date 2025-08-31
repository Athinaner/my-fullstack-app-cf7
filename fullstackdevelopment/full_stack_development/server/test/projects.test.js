import { describe, it, before, after, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { createApp } from '../src/app.js'
import { startTestDatabase, stopTestDatabase, resetDatabase } from './helpers/setup-test-db.js'
import { UserModel } from '../src/domain/models/User.js'

const app = createApp()

async function registerAndToken(email = 'owner@example.com') {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Owner', email, password: 'secret1' })
  return res.body.token
}

describe('Projects API', () => {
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

  it('lists empty projects initially', async () => {
    const token = await registerAndToken()
    const res = await request(app).get('/api/projects').set('Authorization', `Bearer ${token}`).expect(200)
    assert.equal(res.body.length, 0)
  })

  it('creates project and appears in list', async () => {
    const token = await registerAndToken()
    const create = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'My Project' })
      .expect(201)

    const list = await request(app).get('/api/projects').set('Authorization', `Bearer ${token}`).expect(200)
    assert.equal(list.body.length, 1)
    assert.equal(list.body[0].name, 'My Project')

    const updated = await request(app)
      .patch(`/api/projects/${create.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'Desc' })
      .expect(200)
    assert.equal(updated.body.description, 'Desc')

    await request(app)
      .delete(`/api/projects/${create.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)
  })

  it('owner can add member', async () => {
    const ownerToken = await registerAndToken('o@example.com')
    const memberRes = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Member', email: 'm@example.com', password: 'secret1' })
      .expect(201)
    const memberId = memberRes.body.user.id

    const project = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ name: 'Team Project' })
      .expect(201)

    const add = await request(app)
      .post(`/api/projects/${project.body.id}/members`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ memberId })
      .expect(200)

    assert.equal(add.body.members.includes(memberId), true)
  })
})
