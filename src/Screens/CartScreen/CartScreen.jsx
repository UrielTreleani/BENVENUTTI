import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useProducts } from '../../hooks/useProducts'
import { formatPrice } from '../../utils/format'
import { maxQuantity } from '../../utils/stock'
import QuantityStepper from '../../Components/QuantityStepper/QuantityStepper'
import styles from './CartScreen.module.css'

function CartScreen() {
  const { items, count, total, setQuantity, removeItem } = useCart()
  const { loading } = useProducts()

  if (loading) {
    return (
      <section className="container page-head">
        <p>Cargando tu carrito...</p>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className={`container ${styles.empty}`}>
        <h1>Tu carrito está vacío</h1>
        <p>Sumá productos del menú y armamos tu pedido.</p>
        <Link to="/menu" className="btn btn-primary">
          Ver el menú
        </Link>
      </section>
    )
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1>Tu carrito</h1>
      </div>

      <div className={styles.layout}>
        <ul className={styles.items}>
          {items.map(({ product, quantity }) => (
            <li key={product.id} className={styles.item}>
              <Link to={`/producto/${product.id}`} className={styles.thumb} aria-hidden="true" tabIndex={-1}>
                <img src={product.img} alt="" width="96" height="96" loading="lazy" />
              </Link>
              <div className={styles.details}>
                <h2 className={styles.name}>
                  <Link to={`/producto/${product.id}`}>{product.name}</Link>
                </h2>
                <span className={styles.unit}>{formatPrice(product.price)} c/u</span>
                <div className={styles.controls}>
                  <QuantityStepper
                    value={quantity}
                    onChange={(value) => setQuantity(product.id, value)}
                    max={maxQuantity(product)}
                    label={`Cantidad de ${product.name}`}
                  />
                  <button
                    type="button"
                    className={styles.remove}
                    onClick={() => removeItem(product.id)}
                    aria-label={`Quitar ${product.name} del carrito`}
                  >
                    <i className="bi bi-trash3" aria-hidden="true"></i>
                    Quitar
                  </button>
                </div>
              </div>
              <span className={styles.lineTotal}>{formatPrice(product.price * quantity)}</span>
            </li>
          ))}
        </ul>

        <aside className={styles.summary} aria-label="Resumen del pedido">
          <h2>Resumen</h2>
          <dl>
            <div>
              <dt>Productos</dt>
              <dd>{count}</dd>
            </div>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
            <div>
              <dt>Envío</dt>
              <dd>A coordinar</dd>
            </div>
            <div className={styles.total}>
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="btn btn-primary">
            Finalizar pedido
          </Link>
          <Link to="/menu" className={styles.continue}>
            Seguir comprando
          </Link>
        </aside>
      </div>
    </div>
  )
}

export default CartScreen
