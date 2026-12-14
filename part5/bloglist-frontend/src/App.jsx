import { useState } from 'react'
import useBlogs from './useBlogs'
import { LoginForm, BlogForm } from './components/Forms'
import Blog from './components/Blog'
import { Page } from './styles'

export default function App() {
  const {
    user,
    blogs,
    loading,
    notice,
    login,
    logout,
    create,
    like,
    remove
  } = useBlogs()

  const [creating, setCreating] = useState(false)

  async function add(data) {
    if (await create(data)) {
      setCreating(false)
    }
  }

  return (
    <Page>
      {notice && (
        <p role={notice.error ? 'alert' : 'status'}>
          {notice.text}
        </p>
      )}

      {!user ? (
        <LoginForm onLogin={login} />
      ) : (
        <>
          <nav>
            {user.name}

            <button
              onClick={() => {
                setCreating(false)
                logout()
              }}
            >
              Log out
            </button>
          </nav>

          {creating ? (
            <BlogForm
              onCreate={add}
              onCancel={() => setCreating(false)}
            />
          ) : (
            <button onClick={() => setCreating(true)}>
              New blog
            </button>
          )}

          <h1>Blogs</h1>

          {loading ? 'Loading...' : blogs.map(b => (
            <Blog
              key={b.id}
              compact
              blog={b}
              user={user}
              onLike={like}
              onRemove={remove}
            />
          ))}
        </>
      )}
    </Page>
  )
}