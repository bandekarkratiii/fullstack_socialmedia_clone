
const express = require('express')
const router = express.Router()

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// =================================
// REGISTER NEW USER
// =================================

router.post('/register', async (req, res) => {
  try {
    const { username, name, email, password } = req.body

    // CHECK EMPTY FIELDS
    if (!username || !name || !email || !password) {
      return res.status(400).json({
        message: 'Please fill all fields'
      })
    }

    // CHECK EXISTING USER
    const existingUser = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: username }
      ]
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'Username or email already exists'
      })
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10)

    // CREATE USER
    const newUser = await User.create({
      username,
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    })

    res.status(201).json({
      message: 'Registration successful!',
      user: {
        id: newUser._id,
        username: newUser.username,
        name: newUser.name,
        email: newUser.email
      }
    })

  } catch (error) {
    res.status(500).json({
      message: 'Registration failed',
      error: error.message
    })
  }
})

// =================================
// USER LOGIN
// =================================

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // CHECK EMPTY FIELDS
    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email/username and password'
      })
    }

    // FIND USER BY EMAIL OR USERNAME
    const loginValue = email.trim()

    const user = await User.findOne({
      $or: [
        { email: loginValue.toLowerCase() },
        { username: loginValue }
      ]
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid login details'
      })
    }

    // CHECK PASSWORD
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    )

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: 'Invalid login details'
      })
    }

    // CHECK JWT SECRET
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'JWT secret is not configured'
      })
    }

    // GENERATE JWT TOKEN
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    // SEND LOGIN RESPONSE
    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
        bio: user.bio
      }
    })

  } catch (error) {
    res.status(500).json({
      message: 'Login failed',
      error: error.message
    })
  }
})

// EXPORT ROUTER
module.exports = router
