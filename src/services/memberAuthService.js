const isLocalhost =
  typeof window !== 'undefined' &&
  /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)

const envApiUrl = (import.meta.env.VITE_API_URL || '').trim()
const API_BASE =
  !isLocalhost && (!envApiUrl || /localhost|127\.0\.0\.1/i.test(envApiUrl))
    ? '/api'
    : envApiUrl || 'http://localhost:5000/api'

async function request(endpoint, { method = 'GET', body } = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}

export function registerMemberApi(payload) {
  return request('/members/register', { method: 'POST', body: payload })
}

export function loginMemberApi(payload) {
  return request('/members/login', { method: 'POST', body: payload })
}
