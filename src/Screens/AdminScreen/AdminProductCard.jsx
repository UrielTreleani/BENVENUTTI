import { useState } from 'react'
import { removeImage, supabase } from '../../lib/supabase'
import { formatPrice } from '../../utils/format'
import { stockLabel } from '../../utils/stock'
import styles from './AdminScreen.module.css'

const friendlyError = (error) =>
  error?.code === '42501' || /row-level security|permission/i.test(error?.message ?? '')
    ? 'No tenés permiso para hacer esto. Cerrá sesión y volvé a entrar.'
    : error?.message || 'Ocurrió un error. Probá de nuevo.'

function AdminProductCard({ product, onEdit, onChanged }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState(false)

  const label = stockLabel(product)
  const tracksStock = product.stock !== null

  const run = async (action) => {
    setBusy(true)
    setError('')
    const { error: actionError } = await action()
    if (actionError) setError(friendlyError(actionError))
    else await onChanged()
    setBusy(false)
    return !actionError
  }

  const toggleAvailable = () =>
    run(() => supabase.from('products').update({ available: !product.available }).eq('id', product.id))

  const changeStock = (delta) =>
    run(() => supabase.from('products').update({ stock: Math.max(0, product.stock + delta) }).eq('id', product.id))

  const remove = async () => {
    setConfirming(false)
    const deleted = await run(() => supabase.from('products').delete().eq('id', product.id))
    // Si la foto se subió desde el panel, también se borra del almacenamiento (solo si el producto se eliminó).
    if (deleted) await removeImage(product.img).catch(() => {})
  }

  return (
    <article className={styles.card}>
      <img className={styles.thumb} src={product.img} alt="" width="96" height="96" loading="lazy" />

      <div className={styles.info}>
        <h3>{product.name}</h3>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <p className={styles.badges}>
          <span className={product.available ? styles.on : styles.off}>
            {product.available ? 'Disponible' : 'No disponible'}
          </span>
          {label && label.tone === 'out' && product.available && <span className={styles.off}>{label.text}</span>}
        </p>

        <div className={styles.stockRow}>
          <span>Stock:</span>
          {tracksStock ? (
            <>
              <button type="button" className={styles.step} onClick={() => changeStock(-1)} disabled={busy || product.stock <= 0} aria-label="Restar uno al stock">
                −
              </button>
              <strong aria-live="polite">{product.stock}</strong>
              <button type="button" className={styles.step} onClick={() => changeStock(1)} disabled={busy} aria-label="Sumar uno al stock">
                +
              </button>
            </>
          ) : (
            <span className={styles.muted}>sin control de cantidad (se activa en "Editar")</span>
          )}
        </div>
        {product.restockDate && <p className={styles.muted}>Vuelve a haber el {product.restockDate.split('-').reverse().join('/')}</p>}
      </div>

      <div className={styles.actions}>
        <button type="button" className="btn btn-outline btn-sm" onClick={onEdit} disabled={busy}>
          Editar
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={toggleAvailable} disabled={busy}>
          {product.available ? 'Pausar' : 'Reactivar'}
        </button>
        {confirming ? (
          <span className={styles.confirm}>
            ¿Eliminar?
            <button type="button" className={styles.danger} onClick={remove} disabled={busy}>
              Sí, eliminar
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setConfirming(false)}>
              No
            </button>
          </span>
        ) : (
          <button type="button" className={styles.dangerOutline} onClick={() => setConfirming(true)} disabled={busy}>
            Eliminar
          </button>
        )}
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </article>
  )
}

export default AdminProductCard
