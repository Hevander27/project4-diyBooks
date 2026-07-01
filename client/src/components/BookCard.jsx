import React from 'react'
import { Link } from 'react-router-dom'
import BookPreview from './BookPreview'
import './BookCard.css'

// A saved custom book in the list view, with edit + delete actions.
const BookCard = ({ book, hex, onDelete }) => {
  return (
    <div className="book-card">
      <div className="book-card__preview">
        <BookPreview selections={book} hex={hex} />
      </div>

      <div className="book-card__body">
        <h3>{book.title}</h3>
        <p className="book-card__specs">
          {book.cover_type} · {book.cover_color} · {book.size} · {book.page_style}
        </p>
        {book.extras && book.extras.length > 0 && (
          <p className="book-card__extras">Extras: {book.extras.join(', ')}</p>
        )}
        <p className="book-card__price">${book.total_price}</p>

        <div className="book-card__actions">
          <Link to={`/edit/${book.id}`} className="book-card__edit">Edit</Link>
          <button className="book-card__delete" onClick={() => onDelete(book.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default BookCard
