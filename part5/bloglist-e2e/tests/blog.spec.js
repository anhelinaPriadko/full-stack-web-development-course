const { test, expect } = require('@playwright/test')

const anna = {
  username: 'anna',
  name: 'Anna',
  password: 'test-only-123'
}

const bob = {
  username: 'bob',
  name: 'Bob',
  password: 'test-only-456'
}

const button = (page, name) =>
  page.getByRole('button', {
    name,
    exact: true
  })

const titles = page =>
  page.locator('article h2')

async function showLogin(page) {
  await page
    .getByRole('link', {
      name: 'Log in'
    })
    .click()

  await expect(
    page.getByLabel('Username')
  ).toBeVisible()
}

async function openBlog(page, title) {
  await page
    .getByRole('link', {
      name: title,
      exact: true
    })
    .click()

  await expect(
    page.getByText('Added by Anna')
  ).toBeVisible()
}

async function login(page, account) {
  await showLogin(page)

  await page
    .getByLabel('Username')
    .fill(account.username)

  await page
    .getByLabel('Password')
    .fill(account.password)

  await button(page, 'Log in').click()
}

async function create(page, title) {
  await page
    .getByText('New blog', { exact: true })
    .click()

  await page.getByLabel('Title').fill(title)

  await page.getByLabel('Author').fill('Dan')

  await page
    .getByLabel('URL')
    .fill('https://example.com/' + title)

  await button(page, 'Create').click()

  await expect(
    page.getByRole('heading', {
      name: title,
      exact: true
    })
  ).toBeVisible()
}

test.beforeEach(async ({ page, request }) => {
  const reset = await request.post(
    '/api/testing/reset'
  )

  expect(reset.status()).toBe(204)

  const result = await request.post(
    '/api/users',
    {
      data: anna
    }
  )

  expect(result.status()).toBe(201)

  await page.goto('/')
})

test('5.17 login form', async ({ page }) => {
  await showLogin(page)

  await expect(
    page.getByLabel('Password')
  ).toBeVisible()

  await expect(
    button(page, 'Log in')
  ).toBeVisible()
})

test('5.18 correct login', async ({ page }) => {
  await login(page, anna)

  await expect(
    page.getByRole('navigation')
  ).toContainText('Anna')

  await page.reload()

  await expect(
    button(page, 'Log out')
  ).toBeVisible()
})

test('5.18 wrong password', async ({ page }) => {
  await login(page, {
    ...anna,
    password: 'wrong'
  })

  await expect(
    page.getByRole('alert')
  ).toContainText('invalid username or password')

  await expect(
    button(page, 'Log out')
  ).toHaveCount(0)
})

test.describe('When logged in', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, anna)

    await expect(
      button(page, 'Log out')
    ).toBeVisible()
  })

  test('5.19 create', async ({ page }) => {
    await create(page, 'Alpha')

    await expect(
      titles(page)
    ).toHaveText(['Alpha'])
  })

  test('5.20 like', async ({ page }) => {
    await create(page, 'Alpha')

    await openBlog(page, 'Alpha')

    await expect(
      page.getByText('Likes: 0')
    ).toBeVisible()

    await button(page, 'Like').click()

    await expect(
      page.getByText('Likes: 1')
    ).toBeVisible()

    await expect(
      page.getByText('Added by Anna')
    ).toBeVisible()
  })

  test('5.21 remove', async ({ page }) => {
    await create(page, 'Alpha')

    await openBlog(page, 'Alpha')

    page.once('dialog', dialog => dialog.accept())

    await button(page, 'Remove').click()

    await expect(
      page.getByText('Blog removed')
    ).toBeVisible()

    await expect(
      page.getByRole('heading', {
        name: 'Blogs'
      })
    ).toBeVisible()

    await expect(
      titles(page)
    ).toHaveCount(0)
  })

  test('5.22 only owner can remove', async ({
    page,
    request
  }) => {
    const res = await request.post('/api/users', {
      data: bob
    })

    expect(res.status()).toBe(201)

    await create(page, 'Alpha')

    await openBlog(page, 'Alpha')

    await expect(
      button(page, 'Remove')
    ).toBeVisible()

    await button(page, 'Log out').click()

    await login(page, bob)

    await expect(
      page.getByRole('navigation')
    ).toContainText('Bob')

    await openBlog(page, 'Alpha')

    await expect(
      button(page, 'Like')
    ).toBeVisible()

    await expect(
      button(page, 'Remove')
    ).toHaveCount(0)
  })

  test('5.23 sort by likes', async ({ page }) => {
    for (const title of ['Alpha', 'Beta', 'Gamma']) {
      await create(page, title)
    }

    for (const [title, count] of [
      ['Beta', 1],
      ['Gamma', 2]
    ]) {
      await openBlog(page, title)

      for (let i = 1; i <= count; i++) {
        await button(page, 'Like').click()

        await expect(
          page.getByText('Likes: ' + i)
        ).toBeVisible()
      }

      await page.goto('/')
    }

    await expect(
      titles(page)
    ).toHaveText([
      'Gamma',
      'Beta',
      'Alpha'
    ])
  })
})