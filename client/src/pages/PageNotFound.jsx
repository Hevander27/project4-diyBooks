import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => (
  <div className="page" style={{ textAlign: 'center', padding: '80px 20px' }}>
    <h1 style={{ fontSize: 50, color: '#1f2a52' }}>Error 404</h1>
    <Link to="/">Return Home</Link>
  </div>
)

export default PageNotFound
