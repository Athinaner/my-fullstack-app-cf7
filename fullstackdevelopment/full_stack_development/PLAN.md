# Πλάνο Υλοποίησης

1. Αρχικοποίηση έργου
   - Δομή φακέλων (`server`, `client`), `.gitignore`, `README.md`, `PLAN.md`, `REPORT.md`, `scripts/git-push.sh`.
2. Back-end (Node.js/Express/MongoDB)
   - Ρύθμιση Express, ασφάλεια (helmet, cors, rate-limit), logging (morgan), dotenv, σύνδεση MongoDB.
   - Αρχιτεκτονική: DTO / Repository / Service / Controller / Middleware / Routes.
   - Οντότητες: `User`, `Project`, `Task`.
   - Authentication/Authorization: JWT, ρόλοι, προστατευμένα endpoints.
   - Validation: Zod schemas.
   - Swagger τεκμηρίωση.
   - Unit tests (βασικά service tests) και Postman collection για integration.
3. Front-end (React/Vite)
   - Routing, Auth context, προστατευμένες διαδρομές.
   - Σελίδες: Login, Register, Dashboard, Projects, Tasks.
   - API client με axios, interceptors.
4. Τεκμηρίωση
   - Ενημέρωση `README.md` (build/deploy), `REPORT.md` (αναλυτικό report), Swagger.
5. Βελτιώσεις/Έλεγχοι
   - ESLint/Prettier, μικρή κάλυψη unit tests.
