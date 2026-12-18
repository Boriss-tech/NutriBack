import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.js'
import contactRouter from './routes/contact.js'

export function createApp() {
  const app = express()

  const origins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  app.use(cors({ origin: origins }))
  app.use(express.json({ limit: '100kb' }))

  app.use('/api/health', healthRouter)
  app.use('/api/contact', contactRouter)

  app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' })
  })

  app.use((err, req, res, _next) => {
    console.error(err)
    res.status(500).json({ error: 'Error interno del servidor' })
  })

  return app
}
