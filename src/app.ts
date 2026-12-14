import express from 'express'
import path from 'node:path'

export function createApp() {
  const app = express()

  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  // Unknown /api routes return JSON, not Express's default HTML 404 page
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' })
  })

  app.use(express.static(path.join(__dirname, '..', 'public')))

  return app
}
