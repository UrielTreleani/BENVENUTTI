import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import styles from './Header.module.css'

function Header() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { count } = useCart()

  const closeMenu = () => setOpen(false)

  const handleSearch = (event) => {
    event.preventDefault()
    const text = query.trim()
    navigate(text ? `/menu?q=${encodeURIComponent(text)}` : '/menu')
    closeMenu()
  }

  const linkClass = ({ isActive }) => (isActive ? styles.active : undefined)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} onClick={closeMenu} aria-label="Benvenutti, ir al inicio">
          <img src="/logo-wordmark.webp" alt="" width="507" height="164" />
        </Link>

        <div className={`${styles.panel} ${open ? styles.open : ''}`} id="menu-principal">
          <form className={styles.search} role="search" onSubmit={handleSearch}>
            <label htmlFor="buscar" className="visually-hidden">
              Buscar en el menú
            </label>
            <input
              id="buscar"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar en el menú"
            />
            <button type="submit" aria-label="Buscar">
              <i className="bi bi-search" aria-hidden="true"></i>
            </button>
          </form>
          <nav className={styles.nav} aria-label="Principal">
            <NavLink to="/menu" className={linkClass} onClick={closeMenu}>
              Menú
            </NavLink>
            <Link to="/#about-us" onClick={closeMenu}>
              Nosotros
            </Link>
            <Link to="/#contact" onClick={closeMenu}>
              Contacto
            </Link>
          </nav>
        </div>

        <div className={styles.actions}>
          <Link to="/carrito" className={styles.iconButton} onClick={closeMenu} aria-label={`Carrito, ${count} ${count === 1 ? 'producto' : 'productos'}`}>
            <i className="bi bi-bag" aria-hidden="true"></i>
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </Link>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.hamburger}`}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
