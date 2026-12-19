const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  if (response.status === 204) return null
  return response.json()
}

export const issueApi = {
  getAll: () => request('/issues?_sort=createdAt&_order=desc'),
  getById: (id) => request(`/issues/${id}`),
  create: (issue) => request('/issues', { method: 'POST', body: JSON.stringify(issue) }),
  update: (id, issue) => request(`/issues/${id}`, { method: 'PATCH', body: JSON.stringify(issue) }),
}
