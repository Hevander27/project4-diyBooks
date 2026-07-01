// Base price of every custom book before options are added.
export const BASE_PRICE = 12

// Look up an option's price from a catalog array by option name.
const priceOf = (catalog, name) => {
  const match = (catalog || []).find((o) => o.name === name)
  return match ? Number(match.price) : 0
}

// Calculate the total price of a book from the user's selections and the option
// catalogs loaded from the API. Extras is an array of selected extra names.
export const calcTotalPrice = (selections, options) => {
  if (!options) return BASE_PRICE

  let total = BASE_PRICE
  total += priceOf(options.coverTypes, selections.cover_type)
  total += priceOf(options.sizes, selections.size)
  total += priceOf(options.pageStyles, selections.page_style)

  for (const extraName of selections.extras || []) {
    total += priceOf(options.extras, extraName)
  }

  return total
}
