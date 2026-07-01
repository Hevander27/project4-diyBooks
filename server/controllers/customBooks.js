import { pool } from '../db/db.js'

// Server-side guard for impossible feature combinations. Mirrors the client-side
// validation so a bad payload is rejected with a clear message even if the UI is bypassed.
const findComboError = ({ cover_type, size, extras = [] }) => {
  if (cover_type === 'Leather-bound' && size === 'Pocket') {
    return 'Leather-bound covers are not available in Pocket size. Choose Standard or Large.'
  }
  if (extras.includes('Dust Jacket') && cover_type === 'Paperback') {
    return 'A Dust Jacket requires a Hardcover or Leather-bound cover.'
  }
  return null
}

// GET /api/custombooks
export const getCustomBooks = async (request, response) => {
  try {
    const results = await pool.query('SELECT * FROM custom_books ORDER BY id ASC')
    response.status(200).json(results.rows)
  } catch (error) {
    response.status(409).json({ error: error.message })
  }
}

// GET /api/custombooks/:id
export const getCustomBook = async (request, response) => {
  try {
    const { id } = request.params
    const results = await pool.query('SELECT * FROM custom_books WHERE id = $1', [id])
    if (results.rows.length === 0) {
      return response.status(404).json({ error: 'Custom book not found' })
    }
    response.status(200).json(results.rows[0])
  } catch (error) {
    response.status(409).json({ error: error.message })
  }
}

// POST /api/custombooks
export const createCustomBook = async (request, response) => {
  try {
    const { title, cover_type, cover_color, size, page_style, extras = [], total_price } = request.body

    if (!title || !cover_type || !cover_color || !size || !page_style) {
      return response.status(400).json({ error: 'Please fill in all required fields.' })
    }

    const comboError = findComboError({ cover_type, size, extras })
    if (comboError) {
      return response.status(400).json({ error: comboError })
    }

    const results = await pool.query(
      `INSERT INTO custom_books (title, cover_type, cover_color, size, page_style, extras, total_price)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [title, cover_type, cover_color, size, page_style, extras, total_price]
    )
    response.status(201).json(results.rows[0])
  } catch (error) {
    response.status(409).json({ error: error.message })
  }
}

// PUT /api/custombooks/:id
export const updateCustomBook = async (request, response) => {
  try {
    const { id } = request.params
    const { title, cover_type, cover_color, size, page_style, extras = [], total_price } = request.body

    if (!title || !cover_type || !cover_color || !size || !page_style) {
      return response.status(400).json({ error: 'Please fill in all required fields.' })
    }

    const comboError = findComboError({ cover_type, size, extras })
    if (comboError) {
      return response.status(400).json({ error: comboError })
    }

    const results = await pool.query(
      `UPDATE custom_books
       SET title = $1, cover_type = $2, cover_color = $3, size = $4, page_style = $5, extras = $6, total_price = $7
       WHERE id = $8 RETURNING *`,
      [title, cover_type, cover_color, size, page_style, extras, total_price, id]
    )
    if (results.rows.length === 0) {
      return response.status(404).json({ error: 'Custom book not found' })
    }
    response.status(200).json(results.rows[0])
  } catch (error) {
    response.status(409).json({ error: error.message })
  }
}

// DELETE /api/custombooks/:id
export const deleteCustomBook = async (request, response) => {
  try {
    const { id } = request.params
    await pool.query('DELETE FROM custom_books WHERE id = $1', [id])
    response.status(200).json({ message: 'Custom book deleted' })
  } catch (error) {
    response.status(409).json({ error: error.message })
  }
}

export default {
  getCustomBooks,
  getCustomBook,
  createCustomBook,
  updateCustomBook,
  deleteCustomBook
}
