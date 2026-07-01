// API calls for saved custom books (full CRUD)
const BASE_URL = '/api/custombooks'

export const getAllCustomBooks = async () => {
  const response = await fetch(BASE_URL)
  if (!response.ok) throw new Error('Failed to fetch custom books')
  return response.json()
}

export const getCustomBook = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) throw new Error('Failed to fetch custom book')
  return response.json()
}

export const createCustomBook = async (book) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Failed to create custom book')
  return data
}

export const updateCustomBook = async (id, book) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Failed to update custom book')
  return data
}

export const deleteCustomBook = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error('Failed to delete custom book')
  return response.json()
}

export default {
  getAllCustomBooks,
  getCustomBook,
  createCustomBook,
  updateCustomBook,
  deleteCustomBook
}
