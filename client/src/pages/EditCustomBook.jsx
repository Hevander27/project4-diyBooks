import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import CustomizerForm from '../components/CustomizerForm'
import { getOptions } from '../services/OptionsAPI'
import { getCustomBook, updateCustomBook } from '../services/CustomBooksAPI'

const EditCustomBook = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [options, setOptions] = useState(null)
  const [book, setBook] = useState(null)

  useEffect(() => {
    Promise.all([getOptions(), getCustomBook(id)])
      .then(([opts, existing]) => {
        setOptions(opts)
        setBook(existing)
      })
      .catch((e) => console.error(e))
  }, [id])

  const handleUpdate = async (updated) => {
    await updateCustomBook(id, updated)
    navigate('/books')
  }

  if (!options || !book) return <p className="status-message">Loading…</p>

  return (
    <div className="page">
      <h2 className="page__title">Edit “{book.title}”</h2>
      <p className="page__subtitle">Tweak any feature — the preview and price update as you go.</p>
      <CustomizerForm
        options={options}
        initialBook={book}
        onSubmit={handleUpdate}
        submitLabel="Update Book"
      />
    </div>
  )
}

export default EditCustomBook
