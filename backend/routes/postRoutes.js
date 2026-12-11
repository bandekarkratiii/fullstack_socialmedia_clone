
const express = require('express')
const router = express.Router()

// TEMPORARY TEST MESSAGE
console.log('POST ROUTES FILE LOADED')

const Post = require('../models/Post')
const User = require('../models/User')
const jwt = require('jsonwebtoken')

// VERIFY LOGGED-IN USER
const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({
        message: 'Please login first'
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.userId)

    if (!user) {
      return res.status(401).json({
        message: 'User not found'
      })
    }

    req.user = user
    next()

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    })
  }
}

// CREATE NEW POST
router.post('/', verifyToken, async (req, res) => {
  try {
    const { image, caption } = req.body

    if (!image) {
      return res.status(400).json({
        message: 'Post image is required'
      })
    }

    const newPost = await Post.create({
      user: req.user._id,
      image,
      caption
    })

    const populatedPost = await newPost.populate(
      'user',
      'username name profilePicture'
    )

    res.status(201).json({
      message: 'Post created successfully!',
      post: populatedPost
    })

  } catch (error) {
    res.status(500).json({
      message: 'Post creation failed',
      error: error.message
    })
  }
})

// GET ALL POSTS
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'username name profilePicture')
      .populate('comments.user', 'username profilePicture')
      .sort({ createdAt: -1 })

    res.status(200).json(posts)

  } catch (error) {
    res.status(500).json({
      message: 'Could not fetch posts',
      error: error.message
    })
  }
})
console.log('REGISTERED POST ROUTES:', router.stack.map(r => r.route && `${Object.keys(r.route.methods)} ${r.route.path}`))
module.exports = router
