import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import productList from '../../data/productsData'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/format'
import QuantityStepper from '../../Components/QuantityStepper/QuantityStepper'
import NotFoundScreen from '../NotFoundScreen/NotFoundScreen'
import styles from './ProductScreen.module.css'

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

function ProductScreen() {
  const { id_product } = useParams()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const product = productList.find((item) => item.id === id_product)

  if (!product) return <NotFoundScreen />

  const handleAdd = () => {
    addItem(product.id, quantity)
    setAdded(true)
  }

  const handleQuantity = (value) => {
    setQuantity(value)
    setAdded(false)
  }

  const tags = product.category.filter((category) => category !== 'destacado')

  return (
    <div className={`container ${styles.page}`}>
      <Link to="/menu" className={styles.back}>
        <i className="bi bi-chevron-left" aria-hidden="true"></i>
        Volver al menú
      </Link>

      <div className={styles.layout}>
        <div className={styles.image}>
          <img src={product.img} alt={product.name} width="900" height="675" />
        </div>

        <div className={styles.info}>
          <h1>{product.name}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <p className={styles.description}>{product.description}</p>

          <ul className={styles.tags}>
            {tags.map((tag) => (
              <li key={tag}>
                <Link to={`/menu?cat=${encodeURIComponent(tag)}`}>{capitalize(tag)}</Link>
              </li>
            ))}
          </ul>

          <div className={styles.buy}>
            <div className={styles.quantity}>
              <span className={styles.label}>Cantidad</span>
              <QuantityStepper value={quantity} onChange={handleQuantity} />
              <span className={styles.subtotal}>Subtotal: {formatPrice(product.price * quantity)}</span>
            </div>

            <button type="button" className="btn btn-primary" onClick={handleAdd}>
              Agregar al carrito
            </button>

            {added && (
              <p className={styles.confirm} role="status">
                <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                Agregado al carrito.{' '}
                <Link to="/carrito">Ver carrito</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductScreen
