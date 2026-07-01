// API call for the customizable feature catalog (cover types, colors, sizes, etc.)
const BASE_URL = '/api/options'

export const getOptions = async () => {
  const response = await fetch(BASE_URL)
  if (!response.ok) throw new Error('Failed to fetch options')
  return response.json()
}

export default { getOptions }
