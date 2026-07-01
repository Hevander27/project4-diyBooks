import { pool } from '../db/db.js'

// GET /api/options -> every customizable feature and its options in one payload,
// so the customizer form can be built entirely from the database.
export const getOptions = async (request, response) => {
  try {
    const [coverTypes, coverColors, sizes, pageStyles, extras] = await Promise.all([
      pool.query('SELECT * FROM cover_types ORDER BY id ASC'),
      pool.query('SELECT * FROM cover_colors ORDER BY id ASC'),
      pool.query('SELECT * FROM sizes ORDER BY id ASC'),
      pool.query('SELECT * FROM page_styles ORDER BY id ASC'),
      pool.query('SELECT * FROM extras ORDER BY id ASC')
    ])

    response.status(200).json({
      coverTypes: coverTypes.rows,
      coverColors: coverColors.rows,
      sizes: sizes.rows,
      pageStyles: pageStyles.rows,
      extras: extras.rows
    })
  } catch (error) {
    response.status(409).json({ error: error.message })
  }
}

export default { getOptions }
