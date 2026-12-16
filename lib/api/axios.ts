import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api/v1'

export const publicApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 15_000,
})

export const privateApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 15_000,
})