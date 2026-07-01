import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CustomizerForm from '../components/CustomizerForm'
import { getOptions } from '../services/OptionsAPI'
import { createCustomBook } from '../services/CustomBooksAPI'

const CreateCustomBook = () => {
  const [options, setOptions] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    getOptions().then(setOptions).catch((e) => console.error(e))
  }, [])

  const handleCreate = async (book) => {
    await createCustomBook(book)
    navigate('/books')
  }

  if (!options) return <p className="status-message">Loading customizer…</p>

  return (
    <div className="page">
      <h2 className="page__title">Build Your Own Book</h2>
      <p className="page__subtitle">Pick your cover, size, pages, and extras — the preview and price update live.</p>
      <CustomizerForm options={options} onSubmit={handleCreate} submitLabel="Save Book" />
    </div>
  )
}

export default CreateCustomBook
