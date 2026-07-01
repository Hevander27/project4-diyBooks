import React, { useState, useMemo } from 'react'
import './CustomizerForm.css'
import BookPreview from './BookPreview'
import { calcTotalPrice } from '../utilities/calcPrice'
import { validateSelections, disabledSizes, disabledExtras } from '../utilities/validation'

// Shared customizer used by both the Create and Edit pages.
// `options` is the catalog from the API; `initialBook` pre-fills the form on edit.
const CustomizerForm = ({ options, initialBook, onSubmit, submitLabel = 'Save Book' }) => {
  const [selections, setSelections] = useState(() => ({
    title: initialBook?.title || '',
    cover_type: initialBook?.cover_type || options.coverTypes[0]?.name || '',
    cover_color: initialBook?.cover_color || options.coverColors[0]?.name || '',
    size: initialBook?.size || options.sizes[0]?.name || '',
    page_style: initialBook?.page_style || options.pageStyles[0]?.name || '',
    extras: initialBook?.extras || []
  }))
  const [error, setError] = useState('')

  const hex = useMemo(() => {
    const match = options.coverColors.find((c) => c.name === selections.cover_color)
    return match ? match.hex : '#1f2a52'
  }, [options.coverColors, selections.cover_color])

  const totalPrice = useMemo(() => calcTotalPrice(selections, options), [selections, options])

  // Options that the current selection makes impossible (disabled early — stretch feature).
  const blockedSizes = disabledSizes(selections)
  const blockedExtras = disabledExtras(selections)

  const setField = (field, value) => {
    setError('')
    setSelections((prev) => ({ ...prev, [field]: value }))
  }

  const toggleExtra = (name) => {
    if (blockedExtras.includes(name)) return
    setError('')
    setSelections((prev) => ({
      ...prev,
      extras: prev.extras.includes(name)
        ? prev.extras.filter((e) => e !== name)
        : [...prev.extras, name]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!selections.title.trim()) {
      setError('Please give your book a title.')
      return
    }

    const comboError = validateSelections(selections)
    if (comboError) {
      setError(comboError)
      return
    }

    try {
      await onSubmit({ ...selections, total_price: totalPrice })
    } catch (err) {
      setError(err.message)
    }
  }

  const priceLabel = (price) => (Number(price) > 0 ? ` (+$${price})` : '')

  return (
    <div className="customizer">
      {/* Left: live visual preview + price */}
      <div className="customizer__preview">
        <BookPreview selections={selections} hex={hex} />
        <div className="customizer__price">
          <span>Total</span>
          <strong>${totalPrice}</strong>
        </div>
      </div>

      {/* Right: the form */}
      <form className="customizer__form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Book Title</span>
          <input
            type="text"
            value={selections.title}
            placeholder="e.g. My Travel Journal"
            onChange={(e) => setField('title', e.target.value)}
          />
        </label>

        <fieldset className="field">
          <span className="field__label">Cover Type</span>
          <div className="options-row">
            {options.coverTypes.map((o) => (
              <button
                type="button"
                key={o.id}
                className={`chip ${selections.cover_type === o.name ? 'chip--active' : ''}`}
                onClick={() => setField('cover_type', o.name)}
              >
                {o.name}{priceLabel(o.price)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <span className="field__label">Cover Color</span>
          <div className="options-row">
            {options.coverColors.map((o) => (
              <button
                type="button"
                key={o.id}
                title={o.name}
                className={`swatch ${selections.cover_color === o.name ? 'swatch--active' : ''}`}
                style={{ backgroundColor: o.hex }}
                onClick={() => setField('cover_color', o.name)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <span className="field__label">Size</span>
          <div className="options-row">
            {options.sizes.map((o) => {
              const blocked = blockedSizes.includes(o.name)
              return (
                <button
                  type="button"
                  key={o.id}
                  disabled={blocked}
                  className={`chip ${selections.size === o.name ? 'chip--active' : ''} ${blocked ? 'chip--blocked' : ''}`}
                  onClick={() => setField('size', o.name)}
                >
                  {o.name}{priceLabel(o.price)}
                </button>
              )
            })}
          </div>
        </fieldset>

        <fieldset className="field">
          <span className="field__label">Page Style</span>
          <div className="options-row">
            {options.pageStyles.map((o) => (
              <button
                type="button"
                key={o.id}
                className={`chip ${selections.page_style === o.name ? 'chip--active' : ''}`}
                onClick={() => setField('page_style', o.name)}
              >
                {o.name}{priceLabel(o.price)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <span className="field__label">Extras</span>
          <div className="options-row">
            {options.extras.map((o) => {
              const blocked = blockedExtras.includes(o.name)
              const active = selections.extras.includes(o.name)
              return (
                <button
                  type="button"
                  key={o.id}
                  disabled={blocked}
                  className={`chip ${active ? 'chip--active' : ''} ${blocked ? 'chip--blocked' : ''}`}
                  onClick={() => toggleExtra(o.name)}
                >
                  {o.name}{priceLabel(o.price)}
                </button>
              )
            })}
          </div>
        </fieldset>

        {error && <p className="customizer__error">⚠️ {error}</p>}

        <button type="submit" className="customizer__submit">{submitLabel}</button>
      </form>
    </div>
  )
}

export default CustomizerForm
