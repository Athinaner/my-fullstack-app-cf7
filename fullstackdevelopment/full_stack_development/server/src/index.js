import 'dotenv/config'
import { createApp } from './app.js'
import { connectToDatabase } from './infrastructure/config/db.js'

const app = createApp()
await connectToDatabase()

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`Server ακούει στο http://localhost:${port}`)
  console.log(`Swagger διαθέσιμο στο http://localhost:${port}/api/docs`)
})
