import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS } from '../../config'
import { useCart } from '../../hooks/useCart'
import { useProducts } from '../../hooks/useProducts'
import { formatPrice } from '../../utils/format'
import { buildOrderMessage, whatsappLink } from '../../utils/whatsapp'
import styles from './CheckoutScreen.module.css'

const initialForm = { name: '', phone: '', zone: '', address: '', payment: 'Efectivo', notes: '' }

const validate = (form) => {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Ingresá tu nombre.'
  if (form.phone.replace(/\D/g, '').length < 8) errors.phone = 'Ingresá un teléfono válido, con característica.'
  if (!form.zone) errors.zone = 'Elegí tu zona de entrega.'
  if (form.address.trim().length < 4) errors.address = 'Ingresá la calle y la altura.'
  return errors
}

function CheckoutScreen() {
  const { items, total, clearCart } = useCart()
  const { loading } = useProducts()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sentUrl, setSentUrl] = useState(null)
  const formRef = useRef(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus()
      return
    }

    const url = whatsappLink(buildOrderMessage({ items, total, customer: form }))
    window.open(url, '_blank', 'noopener')
    setSentUrl(url)
    clearCart()
  }

  if (sentUrl) {
    return (
      <section className={`container ${styles.done}`}>
        <h1>Tu pedido está listo para enviar</h1>
        <p>
          Abrimos WhatsApp con el detalle de tu pedido. Mandá el mensaje para que lo confirmemos y
          coordinemos el envío y el pago.
        </p>
        <div className={styles.doneActions}>
          <a href={sentUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            Abrir WhatsApp de nuevo
          </a>
          <Link to="/" className="btn btn-outline">
            Volver al inicio
          </Link>
        </div>
      </section>
    )
  }

  if (loading) {
    return (
      <section className="container page-head">
        <p>Cargando tu pedido...</p>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className={`container ${styles.done}`}>
        <h1>Tu carrito está vacío</h1>
        <p>Sumá productos del menú para armar tu pedido.</p>
        <Link to="/menu" className="btn btn-primary">
          Ver el menú
        </Link>
      </section>
    )
  }

  const fieldClass = (name) => `field ${errors[name] ? 'field-invalid' : ''}`
  const errorProps = (name) =>
    errors[name] ? { 'aria-invalid': true, 'aria-describedby': `${name}-error` } : {}
  const errorText = (name) =>
    errors[name] && (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]}
      </span>
    )

  return (
    <div className="container">
      <div className="page-head">
        <h1>Finalizar pedido</h1>
        <p>Completá tus datos y te enviamos el pedido por WhatsApp para confirmarlo.</p>
      </div>

      <form ref={formRef} className={styles.layout} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields}>
          <section className={styles.card}>
            <h2>Tus datos</h2>
            <div className={fieldClass('name')}>
              <label htmlFor="name">Nombre y apellido</label>
              <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} {...errorProps('name')} />
              {errorText('name')}
            </div>
            <div className={fieldClass('phone')}>
              <label htmlFor="phone">Teléfono</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="11 1234 5678" value={form.phone} onChange={handleChange} {...errorProps('phone')} />
              {errorText('phone')}
            </div>
          </section>

          <section className={styles.card}>
            <h2>Entrega</h2>
            <div className={fieldClass('zone')}>
              <label htmlFor="zone">Zona</label>
              <select id="zone" name="zone" value={form.zone} onChange={handleChange} {...errorProps('zone')}>
                <option value="">Elegí tu zona</option>
                {BUSINESS.zones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
              {errorText('zone')}
            </div>
            <div className={fieldClass('address')}>
              <label htmlFor="address">Dirección</label>
              <input id="address" name="address" type="text" autoComplete="street-address" placeholder="Calle y altura" value={form.address} onChange={handleChange} {...errorProps('address')} />
              {errorText('address')}
            </div>
            <div className="field">
              <label htmlFor="notes">Aclaraciones (opcional)</label>
              <textarea id="notes" name="notes" value={form.notes} onChange={handleChange} placeholder="Piso, timbre, horario de entrega, alergias..." />
            </div>
          </section>

          <fieldset className={styles.card}>
            <legend>Forma de pago</legend>
            {['Efectivo', 'Transferencia'].map((option) => (
              <label key={option} className={styles.radio}>
                <input type="radio" name="payment" value={option} checked={form.payment === option} onChange={handleChange} />
                {option}
              </label>
            ))}
            <p className={styles.hint}>El pago y el costo del envío se confirman por WhatsApp.</p>
          </fieldset>
        </div>

        <aside className={styles.summary} aria-label="Resumen del pedido">
          <h2>Tu pedido</h2>
          <ul>
            {items.map(({ product, quantity }) => (
              <li key={product.id}>
                <span>
                  {quantity} x {product.name}
                </span>
                <span>{formatPrice(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <div className={styles.total}>
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className={styles.hint}>Envío a coordinar.</p>
          <button type="submit" className="btn btn-primary">
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
            Enviar pedido por WhatsApp
          </button>
          <Link to="/carrito" className={styles.back}>
            Volver al carrito
          </Link>
        </aside>
      </form>
    </div>
  )
}

export default CheckoutScreen
