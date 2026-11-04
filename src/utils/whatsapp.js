import { BUSINESS } from '../config'
import { formatPrice } from './format'

export const whatsappLink = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

export const buildOrderMessage = ({ items, total, customer }) => {
  const lines = items.map(
    ({ product, quantity }) =>
      `- ${quantity} x ${product.name} (${formatPrice(product.price * quantity)})`
  )

  return [
    'Hola, quisiera hacer un pedido:',
    '',
    ...lines,
    '',
    `Total de productos: ${formatPrice(total)} (envío a coordinar)`,
    '',
    `Nombre: ${customer.name}`,
    `Teléfono: ${customer.phone}`,
    `Zona: ${customer.zone}`,
    `Dirección: ${customer.address}`,
    `Forma de pago: ${customer.payment}`,
    customer.notes ? `Aclaraciones: ${customer.notes}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n')
}
