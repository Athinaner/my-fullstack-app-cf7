import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { UserRepository } from '../../infrastructure/repositories/user.repository.js'
import { verifyPassword, hashPassword } from '../../application/security/password.js'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'

export const router = express.Router()

router.use(requireAuth)

router.get('/', async (req, res, next) => {
  try {
    const me = await UserRepository.findById(req.user.id)
    if (!me) return res.status(404).json({ message: 'Χρήστης δεν βρέθηκε' })
    res.json({ id: me._id.toString(), name: me.name, email: me.email, role: me.role })
  } catch (err) { next(err) }
})

const changePwdSchema = z.object({
  body: z.object({ currentPassword: z.string().min(1), newPassword: z.string().min(8) })
})

router.post('/change-password', validate(changePwdSchema), async (req, res, next) => {
  try {
    const user = await UserRepository.findById(req.user.id)
    if (!user) return res.status(404).json({ message: 'Χρήστης δεν βρέθηκε' })
    const ok = await verifyPassword(req.validated.body.currentPassword, user.passwordHash)
    if (!ok) return res.status(400).json({ message: 'Λάθος τρέχων κωδικός' })
    user.passwordHash = await hashPassword(req.validated.body.newPassword)
    await user.save()
    res.json({ message: 'Ο κωδικός ενημερώθηκε' })
  } catch (err) { next(err) }
})
