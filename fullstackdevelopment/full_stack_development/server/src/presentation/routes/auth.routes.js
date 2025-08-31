// Διαδρομές Authentication
import express from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { AuthController } from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/auth.js'
import { loginRateLimiter } from '../middleware/limiters.js'

export const router = express.Router()

const strongPassword = z.string().min(8).regex(/^(?=.*[A-Za-z])(?=.*\d).+$/, 'Ο κωδικός πρέπει να έχει γράμματα και αριθμούς')

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: strongPassword
  })
})

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1)
  })
})

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Εγγραφή χρήστη
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       201:
 *         description: Επιτυχής εγγραφή
 */
router.post('/register', validate(registerSchema), AuthController.register)

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Σύνδεση χρήστη
 *     tags: [Auth]
 */
router.post('/login', loginRateLimiter, validate(loginSchema), AuthController.login)

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     summary: Πληροφορίες τρέχοντος χρήστη
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 */
router.get('/me', requireAuth, AuthController.me)
