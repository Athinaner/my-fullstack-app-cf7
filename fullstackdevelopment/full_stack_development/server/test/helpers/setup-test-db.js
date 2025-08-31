import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'

let mongo

export async function startTestDatabase() {
  mongo = await MongoMemoryServer.create()
  const uri = mongo.getUri()
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
}

export async function stopTestDatabase() {
  await mongoose.disconnect()
  if (mongo) await mongo.stop()
}

export async function resetDatabase() {
  const collections = await mongoose.connection.db.collections()
  for (const collection of collections) {
    await collection.deleteMany({})
  }
}
