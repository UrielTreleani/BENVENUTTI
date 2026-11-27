import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/format'
import { isPurchasable, stockLabel } from '../../utils/stock'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const purchasable = isPurchasable(product)
  const label = stockLabel(product)

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(timer)
  }, [added])

  const handleAdd = () => {
    addItem(product.id, 1)
    setAdded(true)
  }

  return (
    <article className={`${styles.card} ${purchasable ? '' : styles.unavailable}`}>
      <Link to={`/producto/${product.id}`} className={styles.media} tabIndex={-1} aria-hidden="true">
        <img src={product.img} alt="" width="900" height="675" loading="lazy" />
        {label && (
          <span className={`${styles.tag} ${label.tone === 'out' ? styles.tagOut : styles.tagLow}`}>
            {label.text}
          </span>
        )}
      </Link>
      <div className={styles.body}>
        <h3 className={styles.name}>
          <Link to={`/producto/${product.id}`}>{product.name}</Link>
        </h3>
        {label && <p className="visually-hidden">{label.text}</p>}
        <div className={styles.row}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleAdd}
            disabled={!purchasable}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            {!purchasable ? 'Sin stock' : added ? 'Agregado' : 'Agregar'}
          </button>
        </div>
      </div>
      {added && (
        <span className="visually-hidden" role="status">
          {product.name} agregado al carrito
        </span>
      )}
    </article>
  )
}

export default ProductCard
