// Δημιουργία και ρύθμιση του Express app (χωρίς listen) για επαναχρησιμοποίηση σε tests
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'

import { router as apiRouter } from './presentation/routes/index.js'
import { errorHandlerMiddleware, notFoundMiddleware } from './presentation/middleware/error.js'
import { swaggerUi, swaggerSpec } from './presentation/swagger/swagger.js'

export function createApp() {
  const app = express()

  app.use(helmet())
  app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }))
  app.use(express.json())
  app.use(morgan('dev'))

  const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })
  app.use(limiter)

  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
  app.use('/api', apiRouter)

  app.use(notFoundMiddleware)
  app.use(errorHandlerMiddleware)

  return app
}
