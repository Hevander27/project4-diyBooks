import React from 'react'
import './BookPreview.css'

// A live visual preview of the book. The cover COLOR, TYPE, and SIZE all
// visibly change the rendered book (color, thickness, texture, proportions),
// satisfying the "visual change beyond text" requirement.
const BookPreview = ({ selections, hex }) => {
  const { title, cover_type, size, page_style, extras = [] } = selections

  // Size drives the book's proportions.
  const sizeDims = {
    Pocket: { width: 150, height: 220 },
    Standard: { width: 190, height: 270 },
    Large: { width: 230, height: 320 }
  }
  const dims = sizeDims[size] || sizeDims.Standard

  // Cover type drives spine thickness + surface finish.
  const spineWidth = cover_type === 'Leather-bound' ? 26 : cover_type === 'Hardcover' ? 18 : 10
  const finishClass =
    cover_type === 'Leather-bound'
      ? 'book-preview__cover--leather'
      : cover_type === 'Hardcover'
      ? 'book-preview__cover--hardcover'
      : 'book-preview__cover--paperback'

  const hasGoldEdging = extras.includes('Gold Edging')
  const hasRibbon = extras.includes('Ribbon Bookmark')
  const hasDustJacket = extras.includes('Dust Jacket')

  return (
    <div className="book-preview">
      <div
        className="book-preview__stage"
        style={{ width: dims.width + spineWidth, height: dims.height }}
      >
        {/* page block / edging shows to the right of the cover */}
        <div
          className={`book-preview__pages ${hasGoldEdging ? 'book-preview__pages--gold' : ''}`}
          style={{ height: dims.height - 16 }}
        />

        {/* the cover itself, colored by the selected cover color */}
        <div
          className={`book-preview__cover ${finishClass}`}
          style={{ width: dims.width, height: dims.height, backgroundColor: hex || '#1f2a52' }}
        >
          <div className="book-preview__spine" style={{ width: spineWidth }} />
          {hasDustJacket && <div className="book-preview__jacket-band" />}

          <div className="book-preview__label">
            <span className="book-preview__title">{title || 'Untitled'}</span>
            <span className="book-preview__meta">{cover_type} · {page_style}</span>
          </div>

          {hasRibbon && <div className="book-preview__ribbon" />}
        </div>
      </div>
    </div>
  )
}

export default BookPreview
