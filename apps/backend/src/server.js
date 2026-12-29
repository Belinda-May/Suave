import express from 'express'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

// Create our Express application
const app = express()

// Allow the server to read JSON data
app.use(express.json())

// Our first API endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the SUAVE API!',
    status: 'Backend is running successfully.',
  })
})

// Start the server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`SUAVE backend running on http://localhost:${PORT}`)
})