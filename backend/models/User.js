
const mongoose = require('mongoose')

// USER DATABASE STRUCTURE
const userSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true
  },

  profilePicture: {
    type: String,
    default: ''
  },

  bio: {
    type: String,
    default: ''
  },

  followers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],

  following: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]

}, { timestamps: true })

// CREATE USER MODEL
const User = mongoose.model('User', userSchema)

module.exports = User
