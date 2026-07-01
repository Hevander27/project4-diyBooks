import { pool } from './db.js'

// ---------------------------------------------------------------------------
// Option catalogs — the customizable features of a book and their options.
// Prices are in whole dollars (stored as integers) and added to a base price.
// Cover colors carry a hex value that drives the visual book preview.
// ---------------------------------------------------------------------------
const coverTypes = [
  { name: 'Paperback', price: 0 },
  { name: 'Hardcover', price: 8 },
  { name: 'Leather-bound', price: 20 }
]

const coverColors = [
  { name: 'Crimson', hex: '#b5122b' },
  { name: 'Navy', hex: '#1f2a52' },
  { name: 'Forest', hex: '#2e7d5b' },
  { name: 'Charcoal', hex: '#333333' },
  { name: 'Sand', hex: '#d9c79c' },
  { name: 'Plum', hex: '#6d3b6b' }
]

const sizes = [
  { name: 'Pocket', price: 0 },
  { name: 'Standard', price: 4 },
  { name: 'Large', price: 9 }
]

const pageStyles = [
  { name: 'Plain', price: 0 },
  { name: 'Lined', price: 3 },
  { name: 'Dotted', price: 3 }
]

const extras = [
  { name: 'Ribbon Bookmark', price: 2 },
  { name: 'Gold Edging', price: 6 },
  { name: 'Dust Jacket', price: 5 }
]

// A couple of pre-made custom books so the list view isn't empty on first load.
const sampleBooks = [
  {
    title: 'My Midnight Journal',
    cover_type: 'Leather-bound',
    cover_color: 'Charcoal',
    size: 'Standard',
    page_style: 'Dotted',
    extras: ['Ribbon Bookmark', 'Gold Edging'],
    total_price: 46
  },
  {
    title: 'Seaside Sketchbook',
    cover_type: 'Hardcover',
    cover_color: 'Navy',
    size: 'Large',
    page_style: 'Plain',
    extras: ['Dust Jacket'],
    total_price: 37
  }
]

const createTables = async () => {
  const query = `
    DROP TABLE IF EXISTS custom_books;
    DROP TABLE IF EXISTS cover_types;
    DROP TABLE IF EXISTS cover_colors;
    DROP TABLE IF EXISTS sizes;
    DROP TABLE IF EXISTS page_styles;
    DROP TABLE IF EXISTS extras;

    CREATE TABLE cover_types (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      price INTEGER NOT NULL
    );

    CREATE TABLE cover_colors (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      hex VARCHAR(7) NOT NULL
    );

    CREATE TABLE sizes (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      price INTEGER NOT NULL
    );

    CREATE TABLE page_styles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      price INTEGER NOT NULL
    );

    CREATE TABLE extras (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      price INTEGER NOT NULL
    );

    CREATE TABLE custom_books (
      id SERIAL PRIMARY KEY,
      title VARCHAR(100) NOT NULL,
      cover_type VARCHAR(50) NOT NULL,
      cover_color VARCHAR(50) NOT NULL,
      size VARCHAR(50) NOT NULL,
      page_style VARCHAR(50) NOT NULL,
      extras TEXT[] NOT NULL DEFAULT '{}',
      total_price INTEGER NOT NULL
    );
  `
  await pool.query(query)
  console.log('🎉 tables created')
}

const seedCatalog = async (table, rows, columns) => {
  for (const row of rows) {
    const placeholders = columns.map((_, i) => `$${i + 1}`).join(', ')
    const values = columns.map((c) => row[c])
    await pool.query(
      `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`,
      values
    )
  }
  console.log(`✅ seeded ${table} (${rows.length})`)
}

const seedBooks = async () => {
  for (const b of sampleBooks) {
    await pool.query(
      `INSERT INTO custom_books (title, cover_type, cover_color, size, page_style, extras, total_price)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [b.title, b.cover_type, b.cover_color, b.size, b.page_style, b.extras, b.total_price]
    )
  }
  console.log(`📚 seeded custom_books (${sampleBooks.length})`)
}

const reset = async () => {
  await createTables()
  await seedCatalog('cover_types', coverTypes, ['name', 'price'])
  await seedCatalog('cover_colors', coverColors, ['name', 'hex'])
  await seedCatalog('sizes', sizes, ['name', 'price'])
  await seedCatalog('page_styles', pageStyles, ['name', 'price'])
  await seedCatalog('extras', extras, ['name', 'price'])
  await seedBooks()
}

reset()
  .then(() => {
    console.log('✅ DIY Books database seeded successfully')
    pool.end()
  })
  .catch((err) => {
    console.error('⚠️ Error seeding database:', err)
    pool.end()
  })
