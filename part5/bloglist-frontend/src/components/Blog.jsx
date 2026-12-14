import { useState } from 'react'

export default function Blog({
  blog,
  user,
  onLike,
  onRemove,
  compact = false,
  children
}) {
  const [open, setOpen] = useState(false)

  const owner =
    user && user.username === blog.user?.username

  return (
    <article>
      <h2>{children ?? blog.title}</h2>

      <p>{blog.author}</p>

      {compact && (
        <button onClick={() => setOpen(!open)}>
          {open ? 'Hide' : 'View'}
        </button>
      )}

      {(!compact || open) && (
        <div>
          <a href={blog.url}>
            {blog.url}
          </a>

          <p>Likes: {blog.likes ?? 0}</p>

          <p>
            Added by {
              blog.user?.name ||
              blog.user?.username ||
              'Unknown'
            }
          </p>

          {user && (
            <button onClick={() => onLike(blog)}>
              Like
            </button>
          )}

          {owner && (
            <button onClick={() => onRemove(blog)}>
              Remove
            </button>
          )}
        </div>
      )}
    </article>
  )
}