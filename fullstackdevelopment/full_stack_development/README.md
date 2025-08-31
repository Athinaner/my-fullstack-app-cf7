# Full Stack Εφαρμογή (Node.js + React)

Η εργασία υλοποιεί Back-end σε Node.js/Express/MongoDB και Front-end σε React (Vite), με Authentication/Authorization, REST API, Swagger τεκμηρίωση και καθαρή αρχιτεκτονική (DTO/Repository/Service/Controller).

## Απαιτήσεις
- Node.js 18+
- MongoDB 6+ (τοπικά ή μέσω cloud, π.χ. MongoDB Atlas)

## Ρύθμιση
1. Ρύθμιση Server
   - Μεταβείτε στον φάκελο `server`
   - Δημιουργήστε αρχείο `.env` βάσει του `server/.env.example`
   - Εκτελέστε: `npm install`
   - Εκκίνηση development: `npm run dev`
   - Παραγωγή: `npm start`
   - Swagger: `http://localhost:4000/api/docs`
   - Seed admin (προαιρετικά): `node src/scripts/seed-admin.js`

2. Ρύθμιση Client
   - Μεταβείτε στον φάκελο `client`
   - Εκτελέστε: `npm install`
   - Εκκίνηση development: `npm run dev`
   - Η εφαρμογή θα ανοίξει στο `http://localhost:5173`

## Tests
- Τρέξτε από τον φάκελο `server`:
  - `npm test` για μία φορά
  - `npm run test:watch` για συνεχή εκτέλεση
- Τα tests χρησιμοποιούν in-memory MongoDB (mongodb-memory-server) και δεν απαιτούν τοπικό Mongo.

## Deploy (Επισκόπηση)
- Server: Buildless (Node.js), ρύθμιση μεταβλητών περιβάλλοντος και εκκίνηση `node src/index.js`.
- Client: Build με `npm run build` και σερβίρισμα των static αρχείων από CDN/host ή reverse proxy.

Δείτε το `PLAN.md` για το πλάνο υλοποίησης και το `REPORT.md` για το αναλυτικό report. 
