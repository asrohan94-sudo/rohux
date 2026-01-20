import express from "express"
import "dotenv/config"
import connectDB from "./config/db.js"
import { clerkMiddleware } from '@clerk/express'
import cors from "cors"
import clerkWebhooks from "./controllers/clerkWebhooks.js"


const app = express()
app.use(express.json())
app.use(clerkMiddleware())
connectDB()
app.use(cors())




app.use("api/clark", clerkWebhooks)

app.get("/", (req, res) => {
  res.send("app is working")
})

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
