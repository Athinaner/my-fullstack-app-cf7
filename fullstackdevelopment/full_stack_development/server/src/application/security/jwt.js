// Βοηθητικές συναρτήσεις για δημιουργία/έλεγχο JWT
import jwt from 'jsonwebtoken'

const expiresIn = process.env.JWT_EXPIRES_IN || '1d'

function getSecret() {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('Λείπει η μεταβλητή περιβάλλοντος JWT_SECRET')
  }
  return secret
}

export function signJwt(payload) {
  return jwt.sign(payload, getSecret(), { expiresIn })
}

export function verifyJwt(token) {
  return jwt.verify(token, getSecret())
}
