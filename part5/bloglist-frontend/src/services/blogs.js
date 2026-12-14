import axios from 'axios'

const url = '/api/blogs'

const auth = token => ({
  headers: {
    Authorization: `Bearer ${token}`
  }
})

const login = async credentials =>
  (await axios.post('/api/login', credentials)).data

const all = async () =>
  (await axios.get(url)).data

const create = async (data, token) =>
  (await axios.post(url, data, auth(token))).data

const like = async (blog, token) => {
  const data = {
    title: blog.title,
    author: blog.author,
    url: blog.url,
    user: blog.user?.id,
    likes: (blog.likes ?? 0) + 1
  }

  return (
    await axios.put(
      `${url}/${blog.id}`,
      data,
      auth(token)
    )
  ).data
}

const remove = (id, token) =>
  axios.delete(`${url}/${id}`, auth(token))

export default {
  login,
  all,
  create,
  like,
  remove
}