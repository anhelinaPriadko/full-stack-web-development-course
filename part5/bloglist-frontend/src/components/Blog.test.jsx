import { test, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Blog from './Blog'
import { BlogForm } from './Forms'

const owner = {
  username: 'anna',
  name: 'Anna'
}

const blog = {
  id: '1',
  title: 'React',
  author: 'Dan',
  url: 'https://example.com',
  likes: 4,
  user: owner
}

function setup(props = {}) {
  const clicker = userEvent.setup()

  render(
    <Blog blog={blog} {...props} />
  )

  return name =>
    clicker.click(
      screen.getByRole('button', { name })
    )
}

test('5.13 compact view', () => {
  setup({ compact: true })

  expect(
    screen.getByText(blog.title)
  ).toBeVisible()

  expect(
    screen.getByText(blog.author)
  ).toBeVisible()

  expect(
    screen.queryByText(blog.url)
  ).toBeNull()

  expect(
    screen.queryByText(/Likes:/)
  ).toBeNull()
})

test('5.14 details', async () => {
  const click = setup({ compact: true })

  await click('View')

  expect(
    screen.getByText(blog.url)
  ).toBeVisible()

  expect(
    screen.getByText('Likes: 4')
  ).toBeVisible()

  await click('Hide')

  expect(
    screen.queryByText(blog.url)
  ).toBeNull()
})

test('5.15 two likes', async () => {
  const onLike = vi.fn()

  const click = setup({
    user: owner,
    onLike
  })

  await click('Like')
  await click('Like')

  expect(onLike).toHaveBeenCalledTimes(2)
})

test('5.16 submits all fields', async () => {
  const user = userEvent.setup()
  const onCreate = vi.fn()

  render(
    <BlogForm onCreate={onCreate} />
  )

  await user.type(
    screen.getByLabelText('Title'),
    blog.title
  )

  await user.type(
    screen.getByLabelText('Author'),
    blog.author
  )

  await user.type(
    screen.getByLabelText('URL'),
    blog.url
  )

  await user.click(
    screen.getByRole('button', {
      name: 'Create'
    })
  )

  expect(onCreate).toHaveBeenCalledTimes(1)

  expect(onCreate).toHaveBeenCalledWith({
    title: blog.title,
    author: blog.author,
    url: blog.url
  })
})

