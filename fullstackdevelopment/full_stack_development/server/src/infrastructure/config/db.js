// Σύνδεση στη MongoDB χρησιμοποιώντας Mongoose
import mongoose from 'mongoose'

export async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    throw new Error('Λείπει η μεταβλητή περιβάλλοντος MONGODB_URI')
  }

  mongoose.set('strictQuery', true)
  await mongoose.connect(mongoUri)
  console.log('✅ Συνδέθηκε επιτυχώς στη MongoDB')
}
