import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useProducts } from '../../hooks/useProducts'
import { formatPrice } from '../../utils/format'
import { isPurchasable, maxQuantity, stockLabel } from '../../utils/stock'
import QuantityStepper from '../../Components/QuantityStepper/QuantityStepper'
import NotFoundScreen from '../NotFoundScreen/NotFoundScreen'
import styles from './ProductScreen.module.css'

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

function ProductScreen() {
  const { id_product } = useParams()
  const { addItem } = useCart()
  const { products, loading } = useProducts()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (loading) {
    return (
      <div className={`container ${styles.page}`}>
        <p className={styles.loading}>Cargando producto...</p>
      </div>
    )
  }

  const product = products.find((item) => item.id === id_product)

  if (!product) return <NotFoundScreen />

  const purchasable = isPurchasable(product)
  const max = maxQuantity(product)
  const currentQuantity = Math.max(1, Math.min(quantity, max))
  const label = stockLabel(product)

  const handleAdd = () => {
    addItem(product.id, currentQuantity)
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
          {label && (
            <p className={`${styles.stock} ${label.tone === 'out' ? styles.stockOut : styles.stockLow}`}>
              {label.text}
            </p>
          )}
          <p className={styles.description}>{product.description}</p>

          <ul className={styles.tags}>
            {tags.map((tag) => (
              <li key={tag}>
                <Link to={`/menu?cat=${encodeURIComponent(tag)}`}>{capitalize(tag)}</Link>
              </li>
            ))}
          </ul>

          <div className={styles.buy}>
            {purchasable ? (
              <>
                <div className={styles.quantity}>
                  <span className={styles.label}>Cantidad</span>
                  <QuantityStepper value={currentQuantity} onChange={handleQuantity} max={max} />
                  <span className={styles.subtotal}>
                    Subtotal: {formatPrice(product.price * currentQuantity)}
                  </span>
                </div>

                <button type="button" className="btn btn-primary" onClick={handleAdd}>
                  Agregar al carrito
                </button>

                {added && (
                  <p className={styles.confirm} role="status">
                    <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                    Agregado al carrito. <Link to="/carrito">Ver carrito</Link>
                  </p>
                )}
              </>
            ) : (
              <p className={styles.subtotal}>
                Por ahora no podemos tomar pedidos de este producto. Mirá el resto del menú o consultanos por WhatsApp.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductScreen
