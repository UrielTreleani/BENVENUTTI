import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import { useProducts } from '../../hooks/useProducts'
import LoginForm from './LoginForm'
import AdminProductCard from './AdminProductCard'
import ProductForm from './ProductForm'
import styles from './AdminScreen.module.css'

// Estados: loading → signedOut (sin sesión) / notAdmin (sesión sin permisos) / admin
function useAdminAccess() {
  const [access, setAccess] = useState({ status: 'loading', email: '' })

  useEffect(() => {
    if (!supabase) return
    let active = true

    const check = async (session) => {
      if (!session) {
        if (active) setAccess({ status: 'signedOut', email: '' })
        return
      }
      const { data, error } = await supabase.rpc('is_admin')
      if (active) {
        setAccess({ status: !error && data === true ? 'admin' : 'notAdmin', email: session.user.email ?? '' })
      }
    }

    // Se dispara al abrir la página (con la sesión guardada, si hay) y cada vez que se entra o se sale.
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'TOKEN_REFRESHED') return
      // Supabase pide no llamar a su API directamente dentro de este aviso: se difiere un instante.
      setTimeout(() => check(session), 0)
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  return access
}

function AdminScreen() {
  const access = useAdminAccess()
  const { products, loading, error, refresh } = useProducts()
  const [editing, setEditing] = useState(null) // null = cerrado, 'new' = agregar, o el producto a editar

  // Esta pantalla no tiene que aparecer en Google.
  useEffect(() => {
    const previousTitle = document.title
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    document.title = 'Administración | Benvenutti'
    return () => {
      meta.remove()
      document.title = previousTitle
    }
  }, [])

  const handleSaved = () => setEditing(null)

  let content

  if (!isSupabaseConfigured) {
    content = (
      <div className={styles.notice}>
        <h2>Falta conectar la base de datos</h2>
        <p>
          Para usar este panel hay que configurar Supabase. Los pasos están en <code>docs/puesta-en-marcha.md</code>.
        </p>
      </div>
    )
  } else if (access.status === 'loading') {
    content = <p>Cargando...</p>
  } else if (access.status === 'signedOut') {
    content = <LoginForm />
  } else if (access.status === 'notAdmin') {
    content = (
      <div className={styles.notice}>
        <h2>Esta cuenta no tiene permisos</h2>
        <p>
          Entraste como <strong>{access.email}</strong>, pero esa cuenta no está autorizada para editar la tienda.
        </p>
        <button type="button" className="btn btn-outline" onClick={() => supabase.auth.signOut()}>
          Cerrar sesión
        </button>
      </div>
    )
  } else {
    content = (
      <>
        <div className={styles.toolbar}>
          <p>
            Sesión: <strong>{access.email}</strong>
          </p>
          <div className={styles.toolbarActions}>
            <Link to="/" className="btn btn-outline btn-sm">
              Ver la tienda
            </Link>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => supabase.auth.signOut()}>
              Cerrar sesión
            </button>
          </div>
        </div>

        {editing ? (
          <ProductForm
            key={editing === 'new' ? 'new' : editing.id}
            product={editing === 'new' ? null : editing}
            onSaved={handleSaved}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => setEditing('new')}>
            <i className="bi bi-plus-lg" aria-hidden="true"></i>
            Agregar producto
          </button>
        )}

        <h2 className={styles.listTitle}>Productos ({products.length})</h2>

        {loading ? (
          <p>Cargando productos...</p>
        ) : error && products.length === 0 ? (
          <p className={styles.error}>{error}</p>
        ) : (
          <ul className={styles.list}>
            {products.map((product) => (
              <li key={product.id}>
                <AdminProductCard product={product} onEdit={() => setEditing(product)} onChanged={refresh} />
              </li>
            ))}
          </ul>
        )}
      </>
    )
  }

  return (
    <div className={`container ${styles.page}`}>
      <h1>Panel de administración</h1>
      {content}
    </div>
  )
}

export default AdminScreen
