
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

// IMPORT AUTHENTICATION ROUTES
const authRoutes = require('./routes/authRoutes')

// CREATE EXPRESS APPLICATION
const app = express()

// MIDDLEWARE
app.use(cors())
app.use(express.json())

// TEST ROUTE
app.get('/', (req, res) => {
  res.send('Instagram Clone Backend is Running!')
})

// AUTHENTICATION ROUTES
app.use('/api/auth', authRoutes)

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
