// Middleware για 404 και κεντρικό χειρισμό σφαλμάτων

export function notFoundMiddleware(req, res, next) {
  res.status(404).json({ message: 'Δεν βρέθηκε η διαδρομή' })
}

export function errorHandlerMiddleware(err, req, res, next) {
  console.error(err)
  if (res.headersSent) {
    return next(err)
  }
  const status = err.status || 500
  const message = err.message || 'Εσωτερικό σφάλμα διακομιστή'
  res.status(status).json({ message })
}
