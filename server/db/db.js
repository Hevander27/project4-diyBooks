import pg from 'pg'

// Connects to the hosted Render PostgreSQL database using the values in server/.env
const config = {
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  database: process.env.PGDATABASE,
  ssl: {
    rejectUnauthorized: false
  }
}

export const pool = new pg.Pool(config)

export default pool
