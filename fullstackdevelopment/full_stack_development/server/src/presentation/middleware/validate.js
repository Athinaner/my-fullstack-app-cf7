// Middleware επικύρωσης εισόδου με Zod
import { ZodError } from 'zod'

export function validate(schema) {
  return (req, res, next) => {
    try {
      req.validated = schema.parse({
        body: req.body,
        params: req.params,
        query: req.query
      })
      next()
    } catch (err) {
      if (err instanceof ZodError) {
        return res.status(400).json({ message: 'Αποτυχία επικύρωσης', errors: err.errors })
      }
      next(err)
    }
  }
}
