import { describe, it } from 'mocha'
import { expect } from 'chai'
import request from 'supertest'
import { createApp } from '../src/app'

describe('API', () => {
  const app = createApp()

  describe('GET /api/health', () => {
    it('returns 200 with status ok', async () => {
      const res = await request(app).get('/api/health')

      expect(res.status).to.equal(200)
      expect(res.body).to.deep.equal({ status: 'ok' })
    })
  })

  describe('unknown /api route', () => {
    it('returns a JSON 404', async () => {
      const res = await request(app).get('/api/does-not-exist')

      expect(res.status).to.equal(404)
      expect(res.body).to.deep.equal({ error: 'Not found' })
    })
  })

  describe('GET /', () => {
    it('serves the landing page', async () => {
      const res = await request(app).get('/')

      expect(res.status).to.equal(200)
      expect(res.text).to.include('Wait at home, not in the hall')
    })
  })
})
