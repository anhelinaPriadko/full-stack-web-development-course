import {
  Link,
  Navigate,
  Route,
  Routes,
  useMatch,
  useNavigate
} from 'react-router-dom'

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

  const navigate = useNavigate()

  const match = useMatch('/blogs/:id')

  const selected = blogs.find(
    b => b.id === match?.params.id
  )

  const home = () => navigate('/')

  const thenHome = action => async data => {
    if (await action(data)) {
      home()
    }
  }

  const actions = {
    user,
    onLike: like,
    onRemove: thenHome(remove)
  }

  const list = (
    <>
      <h1>Blogs</h1>

      {blogs.map(b => (
        <Blog
          key={b.id}
          compact
          blog={b}
          {...actions}
        >
          <Link to={`/blogs/${b.id}`}>
            {b.title}
          </Link>
        </Blog>
      ))}
    </>
  )

  return (
    <Page>
      <nav>
        <Link to="/">Blogs</Link>

        {user ? (
          <>
            <Link to="/create">
              New blog
            </Link>

            <span>
              {user.name || user.username}
            </span>

            <button
              onClick={() => {
                logout()
                home()
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <Link to="/login">
            Log in
          </Link>
        )}
      </nav>

      {notice && (
        <p role={notice.error ? 'alert' : 'status'}>
          {notice.text}
        </p>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <Routes>
          <Route
            path="/"
            element={list}
          />

          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <LoginForm
                  onLogin={thenHome(login)}
                />
              )
            }
          />

          <Route
            path="/create"
            element={
              user ? (
                <BlogForm
                  onCreate={thenHome(create)}
                  onCancel={home}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/blogs/:id"
            element={
              selected ? (
                <Blog
                  blog={selected}
                  {...actions}
                />
              ) : (
                <p>Blog not found</p>
              )
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      )}
    </Page>
  )
}