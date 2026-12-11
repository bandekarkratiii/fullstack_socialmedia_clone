
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

// IMPORT ROUTES
const authRoutes = require('./routes/authRoutes')
const postRoutes = require('./routes/postRoutes')

// CREATE EXPRESS APPLICATION
const app = express()

// MIDDLEWARE
app.use(cors({
  origin: process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',')
    : true,
  credentials: true
}))

app.use(express.json())

// REQUEST MONITOR
app.use((req, res, next) => {
  console.log('REQUEST RECEIVED:', req.method, req.url)
  next()
})

// TEST ROUTE
app.get('/', (req, res) => {
  res.send('Instagram Clone Backend is Running!')
})

// AUTHENTICATION ROUTES
app.use('/api/auth', authRoutes)

// POST ROUTES
app.use('/api/posts', postRoutes)

// HANDLE UNKNOWN ROUTES
app.use((req, res) => {
  console.log('ROUTE NOT FOUND:', req.method, req.originalUrl)

  res.status(404).json({
    message: 'Route not found',
    requestedURL: req.originalUrl
  })
})

// CONNECT TO MONGODB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.log('MongoDB Connection Failed:', error.message)
  })
