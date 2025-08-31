// Υπηρεσία Authentication
import { UserRepository } from '../../infrastructure/repositories/user.repository.js'
import { hashPassword, verifyPassword } from '../security/password.js'
import { signJwt } from '../security/jwt.js'

export const AuthService = {
  async register({ name, email, password }) {
    const existing = await UserRepository.findByEmail(email)
    if (existing) {
      const err = new Error('Το email χρησιμοποιείται ήδη')
      err.status = 400
      throw err
    }
    const passwordHash = await hashPassword(password)
    const user = await UserRepository.create({ name, email, passwordHash })
    const token = signJwt({ sub: user._id.toString(), role: user.role })
    return { user, token }
  },

  async login({ email, password }) {
    const user = await UserRepository.findByEmail(email)
    if (!user) {
      const err = new Error('Λάθος διαπιστευτήρια')
      err.status = 401
      throw err
    }
    const ok = await verifyPassword(password, user.passwordHash)
    if (!ok) {
      const err = new Error('Λάθος διαπιστευτήρια')
      err.status = 401
      throw err
    }
    const token = signJwt({ sub: user._id.toString(), role: user.role })
    return { user, token }
  }
}
