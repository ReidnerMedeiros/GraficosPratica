import axios from 'axios'

const api = axios.create({
  baseURL: '/api' // relative - o servidor Express serve a API e a SPA
})

export default api
