// Repository για Χρήστη
import { UserModel } from '../../domain/models/User.js'

export const UserRepository = {
  async findByEmail(email) {
    return UserModel.findOne({ email })
  },
  async findById(id) {
    return UserModel.findById(id)
  },
  async create(data) {
    const user = new UserModel(data)
    return user.save()
  },
  async listAll() {
    return UserModel.find().sort({ createdAt: -1 })
  }
}
