import rateLimit from 'express-rate-limit'

// Περιοριστής ρυθμού αποκλειστικά για login ώστε να μετριάζονται brute-force επιθέσεις
export const loginRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 λεπτά
  max: 20, // 20 προσπάθειες ανά 10'
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Πολλές προσπάθειες σύνδεσης. Δοκιμάστε αργότερα.' }
})
