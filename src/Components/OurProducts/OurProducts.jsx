import { Link } from 'react-router-dom'
import ProductList from '../ProductList/ProductList'
import productList from '../../data/productsData'
import styles from './OurProducts.module.css'

function OurProducts() {
  const featured = productList.filter((product) => product.category.includes('destacado'))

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
      <ProductList products={featured} />
    </section>
  )
}

export default OurProducts
