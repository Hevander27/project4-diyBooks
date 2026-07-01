import './App.css'
import React from 'react'
import { useRoutes, Link, NavLink } from 'react-router-dom'
import CreateCustomBook from './pages/CreateCustomBook'
import EditCustomBook from './pages/EditCustomBook'
import ViewCustomBooks from './pages/ViewCustomBooks'
import PageNotFound from './pages/PageNotFound'

const App = () => {
  const element = useRoutes([
    { path: '/', element: <CreateCustomBook /> },
    { path: '/books', element: <ViewCustomBooks /> },
    { path: '/edit/:id', element: <EditCustomBook /> },
    { path: '/*', element: <PageNotFound /> }
  ])

  return (
    <div className="App">
      <header className="site-header">
        <div className="header-container">
          <Link to="/" className="header-left">
            <img src="/logo.png" alt="DIY Books logo" />
            <h1>DIY Books</h1>
          </Link>
          <nav className="header-right">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'navBtn navBtn--active' : 'navBtn')}>Build</NavLink>
            <NavLink to="/books" className={({ isActive }) => (isActive ? 'navBtn navBtn--active' : 'navBtn')}>My Books</NavLink>
          </nav>
        </div>
      </header>

      {element}
    </div>
  )
}

export default App
