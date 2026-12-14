const router = require('express').Router()
const mongoose = require('mongoose')
const Blog = require('../models/blog')
const User = require('../models/user')

router.post('/reset', async (req, res) => {
  if (
    process.env.NODE_ENV !== 'test' ||
    mongoose.connection.name !== 'bloglist_test'
  ) {
    return res.sendStatus(403)
  }

  await Blog.deleteMany({})
  await User.deleteMany({})

  res.status(204).end()
})

module.exports = router