import { Link } from 'react-router-dom'
import styles from './NotFoundScreen.module.css'

function NotFoundScreen() {
  return (
    <section className={`container ${styles.box}`}>
      <h1>Esta página no existe</h1>
      <p>Puede que el link esté desactualizado o que el producto ya no esté disponible.</p>
      <div className={styles.actions}>
        <Link to="/menu" className="btn btn-primary">
          Ver el menú
        </Link>
        <Link to="/" className="btn btn-outline">
          Ir al inicio
        </Link>
      </div>
    </section>
  )
}

export default NotFoundScreen
