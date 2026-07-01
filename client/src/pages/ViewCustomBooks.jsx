import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './ViewCustomBooks.css'
import BookCard from '../components/BookCard'
import { getAllCustomBooks, deleteCustomBook } from '../services/CustomBooksAPI'
import { getOptions } from '../services/OptionsAPI'

const ViewCustomBooks = () => {
  const [books, setBooks] = useState([])
  const [colorMap, setColorMap] = useState({})
  const [loading, setLoading] = useState(true)

  const loadBooks = async () => {
    const data = await getAllCustomBooks()
    setBooks(data)
  }

  useEffect(() => {
    const init = async () => {
      try {
        const [booksData, options] = await Promise.all([getAllCustomBooks(), getOptions()])
        setBooks(booksData)
        // name -> hex lookup so each saved book renders in its real cover color
        const map = {}
        options.coverColors.forEach((c) => { map[c.name] = c.hex })
        setColorMap(map)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  const handleDelete = async (id) => {
    await deleteCustomBook(id)
    await loadBooks()
  }

  return (
    <div className="page">
      <h2 className="page__title">My Custom Books</h2>
      <p className="page__subtitle">
        Every book you’ve designed. <Link to="/">Create a new one →</Link>
      </p>

      <div className="books-grid">
        {loading ? (
          <p className="status-message">Loading…</p>
        ) : books.length > 0 ? (
          books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              hex={colorMap[book.cover_color]}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <p className="status-message">No custom books yet. <Link to="/">Build your first one!</Link></p>
        )}
      </div>
    </div>
  )
}

export default ViewCustomBooks
