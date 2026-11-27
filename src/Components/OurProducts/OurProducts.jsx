import { Link } from 'react-router-dom'
import ProductList from '../ProductList/ProductList'
import { useProducts } from '../../hooks/useProducts'
import styles from './OurProducts.module.css'

function OurProducts() {
  const { products, loading, error, retry } = useProducts()
  const featured = products.filter((product) => product.category.includes('destacado'))

  return (
    <section className={`container ${styles.section}`} id="products">
      <div className={styles.header}>
        <div>
          <h2>Nuestros productos</h2>
          <p>Los más vendidos</p>
        </div>
        <Link to="/menu" className="btn btn-outline">
          Ver todo el menú
        </Link>
      </div>

      {loading ? (
        <p className={styles.status}>Cargando productos...</p>
      ) : error && products.length === 0 ? (
        <div className={styles.status}>
          <p>No pudimos cargar los productos. Revisá tu conexión e intentá de nuevo.</p>
          <button type="button" className="btn btn-primary" onClick={retry}>
            Reintentar
          </button>
        </div>
      ) : (
        <ProductList products={featured} />
      )}
    </section>
  )
}

export default OurProducts
