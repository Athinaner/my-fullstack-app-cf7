# Τεκμηρίωση: Εγκατάσταση, Χρήση, Ασφάλεια και Συμμόρφωση

## 1) Εγκατάσταση σε νέο υπολογιστή (Windows/PowerShell)

- Προαπαιτούμενα
  - Node.js 18+
  - MongoDB 6+ (τοπικό service ή MongoDB Atlas)
  - Git (προαιρετικό), Git Bash για `scripts/git-push.sh`

- Λήψη κώδικα
```powershell
Set-Location D:\ergasies
git clone <REPO_URL> full_stack_development
Set-Location .\full_stack_development\full_stack_development
```

- Ρύθμιση Βάσης Δεδομένων (μία από τις δύο επιλογές)
  - Επιλογή A: Τοπικό MongoDB (Service ή Foreground)
    ```powershell
    # Εκκίνηση service (τρέξε PowerShell ως Διαχειριστής)
    Start-Service -Name MongoDB
    ```
    Εναλλακτικά foreground (κρατήστε το παράθυρο ανοιχτό):
    ```powershell
    New-Item -ItemType Directory -Force C:\data\db | Out-Null
    New-Item -ItemType Directory -Force C:\data\log | Out-Null
    $Mongod = (Get-ChildItem "C:\Program Files\MongoDB\Server" -Recurse -Filter mongod.exe | Select-Object -First 1 -ExpandProperty FullName)
    & $Mongod --dbpath C:\data\db --logpath C:\data\log\mongod.log --logappend --bind_ip 127.0.0.1
    ```
  - Επιλογή B: MongoDB Atlas
    - Δημιουργήστε free cluster, χρήστη, IP allowlist
    - Κρατήστε το connection string `mongodb+srv://...` για το `.env`

- Backend (server)
```powershell
Set-Location D:\ergasies\full_stack_development\full_stack_development\server
Copy-Item .env.example .env
# Ανοίξτε το .env και ρυθμίστε (τοπικό παράδειγμα):
# PORT=4000
# MONGODB_URI=mongodb://127.0.0.1:27017/taskapp
# JWT_SECRET=<ισχυρό_μυστικό>
# JWT_EXPIRES_IN=1d
# CORS_ORIGIN=http://127.0.0.1:5174

npm install

# (Προαιρετικό) Δημιουργία admin
npm run seed

# Εκκίνηση backend
npm run dev
# Swagger: http://127.0.0.1:4000/api/docs
```

- Frontend (client)
```powershell
Set-Location D:\ergasies\full_stack_development\full_stack_development\client
npm install
npm run dev:debug
Start-Process http://127.0.0.1:5174
```

- Σύνδεση
  - Admin (αν έγινε seed): `admin@example.com` / `admin123` → σελίδα `/admin`
  - Απλός χρήστης: `/register` → δημιουργία λογαριασμού → login

- Tests (δεν απαιτούν MongoDB)
```powershell
Set-Location D:\ergasies\full_stack_development\full_stack_development\server
npm test
```

- Troubleshooting
  - 404 στο `http://127.0.0.1:4000`: το root δεν έχει route. Άνοιγμα `http://127.0.0.1:4000/api/docs`
  - Σφάλμα Mongo `::1`: στο `.env` χρησιμοποίησε `mongodb://127.0.0.1:27017/taskapp`
  - Client δεν ανοίγει: `npm run dev:debug` και άνοιγμα `http://127.0.0.1:5174`
  - Νέες εξαρτήσεις server: `npm install` στον φάκελο `server`


## 2) Οδηγίες Χρήσης (UI & API)

- UI
  - Login/Register → Dashboard με στατιστικά (γράφημα bar/line)
  - Projects: δημιουργία/πλοήγηση στα tasks
  - Tasks: φίλτρα `status`/`q`, δημιουργία, αλλαγή κατάστασης, διαγραφή
  - Admin: λίστα χρηστών, αλλαγή ρόλων, λήψη reports (CSV/PDF)
  - Προφίλ: προβολή στοιχείων και αλλαγή κωδικού

- API (ενδεικτικά)
  - Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
  - Projects: `GET/POST /api/projects`, `PATCH/DELETE /api/projects/{id}`, `POST /api/projects/{id}/members`
  - Tasks: `GET /api/projects/{id}/tasks?status=&q=&from=&to=`, `POST /api/projects/{id}/tasks`, `PATCH/DELETE /api/tasks/{id}`
  - Admin: `GET /api/admin/stats/summary`, `GET /api/admin/stats/recent`, `PATCH /api/admin/users/{userId}/role`, `GET /api/admin/reports/*.csv`, `GET /api/admin/reports/summary.pdf`
  - Profile: `GET /api/profile`, `POST /api/profile/change-password`


## 3) Security Review (ευρήματα & συστάσεις)

- Εφαρμοσμένα μέτρα
  - JWT auth με ρόλους (`user`/`admin`), middleware `requireAuth/requireRole`
  - Επικύρωση εισόδου με Zod (body/params/query) σε όλα τα endpoints
  - Helmet, CORS, rate-limit (γενικά + ειδικό στο `/auth/login`), morgan logs
  - Κωδικοί: ελάχιστο μήκος 8, γράμματα+αριθμοί, hash με bcrypt
  - Πρόσβαση σε projects/tasks: έλεγχος owner/member
  - Αποφυγή raw queries: Repositories με Mongoose

- Κίνδυνοι/βελτιώσεις για παραγωγή
  - Token storage στο UI: τώρα `localStorage` (απλό). Για production προτείνεται HttpOnly Secure SameSite cookies + CSRF
  - Refresh tokens/rotation: συνίσταται για συνεδρίες μεγάλης διάρκειας
  - CSP αυστηρό (αποφυγή inline scripts), HSTS, COOP/CORP headers
  - Secrets management (π.χ. .env μέσω secret store, όχι στο repo)
  - Στοχευμένο rate-limit ανά IP/χρήστη, lockout μετά από αποτυχημένες προσπάθειες
  - Structured logs (JSON), απομάκρυνση PII από logs, monitoring/alerts
  - Backups/Indexes/Archiving πολιτικές στη MongoDB

Συμπέρασμα: η τρέχουσα υλοποίηση είναι ασφαλής για εκπαιδευτικό/δοκιμαστικό περιβάλλον. Για production απαιτούνται τα παραπάνω σκληρύνσεις.


## 4) Συμμόρφωση με `Project`

- Domain Model + ΒΔ: Υλοποιήθηκαν `User`, `Project`, `Task` σε MongoDB (Mongoose)
- DAO/Repository/DTO/Service/Controller: πλήρης εφαρμογή αρχιτεκτονικής
- Back-end: Node.js/Express/MongoDB
- Front-end: React (Vite) με προστατευμένες σελίδες
- Authentication/Authorization: JWT, ρόλοι, προστατευμένα endpoints & σελίδες
- Unit tests: Auth/Projects/Tasks με in-memory MongoDB
- Swagger: τεκμηρίωση στο `/api/docs`
- README: οδηγίες build/deploy
- Επιπλέον: Admin panel (ρόλοι, reports CSV/PDF), στατιστικά/γραφικά, Tailwind UI, dark mode, φίλτρα, seed admin

Απάντηση: Καλύπτουμε στο 100% τα ζητούμενα του `Project` και έχουμε προσθέσει επιπλέον λειτουργικότητα που ενισχύει το έργο.


## 5) Παραπομπές/Χρήσιμα
- README: συνοπτικές οδηγίες build/deploy
- PLAN: πλάνο υλοποίησης
- REPORT: αναλυτικό report προόδου/αποφάσεων
- Swagger: `http://127.0.0.1:4000/api/docs`
