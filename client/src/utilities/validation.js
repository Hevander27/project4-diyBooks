// Rules for impossible feature combinations. Kept in one place so both the
// live customizer (to disable options early) and form submission use the same logic.

// Returns an error message for the current selections, or null if the combo is valid.
export const validateSelections = (selections) => {
  const { cover_type, size, extras = [] } = selections

  if (cover_type === 'Leather-bound' && size === 'Pocket') {
    return 'Leather-bound covers are not available in Pocket size. Choose Standard or Large.'
  }
  if (extras.includes('Dust Jacket') && cover_type === 'Paperback') {
    return 'A Dust Jacket requires a Hardcover or Leather-bound cover.'
  }
  return null
}

// Given the current selections, decide which SIZE option names must be disabled.
export const disabledSizes = (selections) => {
  if (selections.cover_type === 'Leather-bound') return ['Pocket']
  return []
}

// Given the current selections, decide which EXTRA option names must be disabled.
export const disabledExtras = (selections) => {
  if (selections.cover_type === 'Paperback') return ['Dust Jacket']
  return []
}
