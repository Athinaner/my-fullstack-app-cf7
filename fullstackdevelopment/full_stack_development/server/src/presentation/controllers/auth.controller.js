// Controller για Authentication
import { AuthService } from '../../application/services/auth.service.js'
import { toUserDTO } from '../../application/dto/user.dto.js'

export const AuthController = {
  async register(req, res, next) {
    try {
      const { name, email, password } = req.validated.body
      const { user, token } = await AuthService.register({ name, email, password })
      res.status(201).json({ user: toUserDTO(user), token })
    } catch (err) {
      next(err)
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.validated.body
      const { user, token } = await AuthService.login({ email, password })
      res.json({ user: toUserDTO(user), token })
    } catch (err) {
      next(err)
    }
  },

  async me(req, res) {
    res.json({ user: { id: req.user.id, role: req.user.role } })
  }
}
