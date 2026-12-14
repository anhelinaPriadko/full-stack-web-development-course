import { useState } from 'react'

export function LoginForm({ onLogin }) {
  function submit(event) {
    event.preventDefault()

    onLogin(
      Object.fromEntries(
        new FormData(event.currentTarget)
      )
    )
  }

  return (
    <form onSubmit={submit}>
      <h2>Log in</h2>

      <label>
        Username
        <input
          name="username"
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          required
        />
      </label>

      <button type="submit">
        Log in
      </button>
    </form>
  )
}

export function BlogForm({ onCreate, onCancel }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  function submit(event) {
    event.preventDefault()

    onCreate({
      title: title.trim(),
      author: author.trim(),
      url: url.trim()
    })
  }

  return (
    <form onSubmit={submit}>
      <h2>New blog</h2>

      <label>
        Title
        <input
          required
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </label>

      <label>
        Author
        <input
          value={author}
          onChange={e => setAuthor(e.target.value)}
        />
      </label>

      <label>
        URL
        <input
          required
          type="url"
          pattern="https?://.+"
          value={url}
          onChange={e => setUrl(e.target.value)}
        />
      </label>

      <button type="submit">
        Create
      </button>

      <button
        type="button"
        onClick={onCancel}
      >
        Cancel
      </button>
    </form>
  )
}