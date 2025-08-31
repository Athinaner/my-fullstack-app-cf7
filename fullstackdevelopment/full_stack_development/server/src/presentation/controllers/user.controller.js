// Controller για Χρήστες
import { UserRepository } from '../../infrastructure/repositories/user.repository.js'
import { toUserDTO } from '../../application/dto/user.dto.js'

export const UserController = {
  async list(req, res, next) {
    try {
      const users = await UserRepository.listAll()
      res.json(users.map(toUserDTO))
    } catch (err) {
      next(err)
    }
  }
}
