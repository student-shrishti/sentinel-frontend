import axios from 'axios'

const client = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

client.interceptors.response.use(
  (res) => res.data,
  (err) => Promise.reject(err)
)

export default client