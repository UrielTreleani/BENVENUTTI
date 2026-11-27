import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { buildOrderMessage, whatsappLink } from '../../utils/whatsapp'
import NotFoundScreen from '../NotFoundScreen/NotFoundScreen'
import styles from './PaymentResultScreen.module.css'

// Mercado Pago devuelve al cliente a /pago/exitoso, /pago/pendiente o /pago/fallido
// (se configuran en api/create-preference.js, en back_urls).
const MESSAGES = {
  exitoso: {
    title: '¡Gracias por tu compra!',
    text: 'Mercado Pago nos avisa cuando se acredita el pago. Mandanos tus datos de entrega por WhatsApp para coordinar el envío.',
  },
  pendiente: {
    title: 'Tu pago está pendiente',
    text: 'Cuando se acredite, vamos a confirmar tu pedido. Podés mandarnos tus datos de entrega por WhatsApp mientras tanto.',
  },
  fallido: {
    title: 'No se pudo completar el pago',
    text: 'Tu carrito sigue guardado. Podés intentar de nuevo o hacer el pedido por WhatsApp.',
  },
}

// El checkout guarda el pedido en el navegador justo antes de ir a Mercado Pago.
const readOrder = () => {
  try {
    return JSON.parse(localStorage.getItem('benvenutti-pedido'))
  } catch {
    return null
  }
}

function PaymentResultScreen() {
  const { status } = useParams()
  const [params] = useSearchParams()
  const { clearCart } = useCart()
  const [order] = useState(readOrder)

  const content = MESSAGES[status]
  const paymentId = params.get('payment_id')

  useEffect(() => {
    if (status === 'exitoso' || status === 'pendiente') clearCart()
  }, [status, clearCart])

  if (!content) return <NotFoundScreen />

  const paymentLabel = `Mercado Pago${paymentId ? ` (pago n° ${paymentId})` : ''}`

  const whatsappUrl = order
    ? whatsappLink(
        buildOrderMessage({
          items: order.items,
          total: order.total,
          customer: { ...order.form, payment: paymentLabel },
          intro: 'Hola, hice un pedido y lo pagué por Mercado Pago:',
        })
      )
    : whatsappLink(`Hola, hice un pedido y lo pagué por ${paymentLabel}.`)

  return (
    <section className={`container ${styles.box}`}>
      <h1>{content.title}</h1>
      <p>{content.text}</p>
      <div className={styles.actions}>
        {status !== 'fallido' && (
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
            Enviar datos por WhatsApp
          </a>
        )}
        <Link to={status === 'fallido' ? '/checkout' : '/'} className="btn btn-outline">
          {status === 'fallido' ? 'Intentar de nuevo' : 'Volver al inicio'}
        </Link>
      </div>
    </section>
  )
}

export default PaymentResultScreen
