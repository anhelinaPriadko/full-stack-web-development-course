const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const bcrypt = require('bcryptjs')
const app = require('../app')
const api = supertest(app)
const Blog = require('../models/blog')
const User = require('../models/user')
const helper = require('./test_helper')

let token
let user

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('secret', 10)
  user = new User({ username: 'testuser', name: 'Test User', passwordHash })
  await user.save()

  const loginResponse = await api
    .post('/api/login')
    .send({ username: 'testuser', password: 'secret' })

  token = loginResponse.body.token

  const initialBlogsWithUser = helper.initialBlogs.map(blog => ({
    ...blog,
    user: user._id
  }))
  await Blog.insertMany(initialBlogsWithUser)
})

describe('when there is initially some blogs saved', () => {
  test('all blogs are returned as json', async () => {
    const response = await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
    assert.strictEqual(response.body.length, helper.initialBlogs.length)
  })

  test('each blog has an id instead of _id', async () => {
    const { body } = await api.get('/api/blogs').expect(200)
    assert.ok(body.length > 0)
    for (const blog of body) {
      assert.ok(blog.id)
      assert.strictEqual(blog._id, undefined)
    }
  })

  test('updating likes saves the new value and preserves the creator', async () => {
    const [blog] = await helper.blogsInDb()
    const likes = blog.likes + 1
    const response = await api
      .put(`/api/blogs/${blog.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ likes })
      .expect(200)

    assert.strictEqual(response.body.likes, likes)
    assert.strictEqual(response.body.user.username, user.username)
    const saved = await Blog.findById(blog.id)
    assert.strictEqual(saved.likes, likes)
  })

  describe('addition of a new blog', () => {
    test('a valid blog can be added with token', async () => {
      const newBlog = {
        title: 'Canonical string reduction',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
        likes: 12,
      }

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)
    })

    test('likes defaults to zero when omitted', async () => {
      const response = await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'No likes yet', url: 'https://example.com/blog' })
        .expect(201)

      assert.strictEqual(response.body.likes, 0)
      const saved = await Blog.findById(response.body.id)
      assert.strictEqual(saved.likes, 0)
    })

    for (const field of ['title', 'url']) {
      test(`missing ${field} returns 400 and saves nothing`, async () => {
        const blog = { title: 'Example', url: 'https://example.com/blog' }
        delete blog[field]
        await api
          .post('/api/blogs')
          .set('Authorization', `Bearer ${token}`)
          .send(blog)
          .expect(400)

        const blogs = await helper.blogsInDb()
        assert.strictEqual(blogs.length, helper.initialBlogs.length)
      })
    }

    test('fails with status 401 if token is not provided', async () => {
      const newBlog = {
        title: 'Unauthorized blog',
        author: 'Hacker',
        url: 'https://example.com/unauthorized',
      }

      await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(401)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })
  })

  describe('deletion of a blog', () => {
    test('succeeds with status code 204 if id is valid and token belongs to creator', async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]

      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set('Authorization', `Bearer ${token}`)
        .expect(204)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)
    })
  })
})

after(async () => {
  await mongoose.connection.close()
})