// Δημιουργία αρχικού admin χρήστη για δοκιμές
import 'dotenv/config'
import { connectToDatabase } from '../../src/infrastructure/config/db.js'
import { UserModel } from '../../src/domain/models/User.js'
import { hashPassword } from '../../src/application/security/password.js'

async function main() {
  await connectToDatabase()

  const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com'
  const password = process.env.SEED_ADMIN_PASSWORD || 'admin123'

  let user = await UserModel.findOne({ email })
  if (!user) {
    const passwordHash = await hashPassword(password)
    user = await UserModel.create({ name: 'Administrator', email, passwordHash, role: 'admin' })
    console.log('✅ Δημιουργήθηκε admin:', email)
  } else {
    if (user.role !== 'admin') {
      user.role = 'admin'
      await user.save()
    }
    console.log('ℹ️ Υπάρχει ήδη admin:', email)
  }

  console.log('Συνδεθείτε με:', { email, password })
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
