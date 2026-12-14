import { useEffect, useState } from 'react'
import api from './services/blogs'

const key = 'bloglist.user'

export default function useBlogs() {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem(key))
  )

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        setBlogs(await api.all())
      } catch {
        setNotice({
          error: true,
          text: 'Could not load blogs'
        })
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  useEffect(() => {
    if (!notice) return

    const timer = setTimeout(() => {
      setNotice(null)
    }, 5000)

    return () => clearTimeout(timer)
  }, [notice])

  function logout() {
    localStorage.removeItem(key)
    setUser(null)
    setNotice(null)
  }

  async function run(action) {
    try {
      await action()
      return true
    } catch (err) {
      if (err.response?.status === 401) {
        logout()
      }

      setNotice({
        error: true,
        text: err.response?.data?.error || 'Request failed'
      })

      return false
    }
  }

  const login = data => run(async () => {
    const account = await api.login(data)

    localStorage.setItem(
      key,
      JSON.stringify(account)
    )

    setUser(account)

    setNotice({
      text: 'Logged in'
    })
  })

  const create = data => run(async () => {
    const added = await api.create(data, user.token)

    setBlogs(old => [...old, added])

    setNotice({
      text: `Added ${added.title}`
    })
  })

  const like = blog => run(async () => {
    const updated = await api.like(blog, user.token)

    setBlogs(old =>
      old.map(b =>
        b.id === updated.id ? updated : b
      )
    )

    setNotice({
      text: 'Like saved'
    })
  })

  async function remove(blog) {
    if (!window.confirm(`Remove ${blog.title}?`)) {
      return false
    }

    return run(async () => {
      await api.remove(blog.id, user.token)

      setBlogs(old =>
        old.filter(b => b.id !== blog.id)
      )

      setNotice({
        text: 'Blog removed'
      })
    })
  }

  const sorted = [...blogs].sort(
    (a, b) => (b.likes ?? 0) - (a.likes ?? 0)
  )

  return {
    user,
    blogs: sorted,
    loading,
    notice,
    login,
    logout,
    create,
    like,
    remove
  }
}