
const mongoose = require('mongoose')

// INSTAGRAM POST DATABASE STRUCTURE
const postSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  image: {
    type: String,
    required: true
  },

  caption: {
    type: String,
    default: ''
  },

  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],

  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]

}, { timestamps: true })

// CREATE POST MODEL
const Post = mongoose.model('Post', postSchema)

module.exports = Post
