export const LOW_STOCK = 5

// ¿Se puede comprar? Tiene que estar disponible y, si se controla la cantidad, quedar al menos una.
export const isPurchasable = (product) =>
  product.available && (product.stock === null || product.stock > 0)

// Cantidad máxima que se puede pedir de un producto.
export const maxQuantity = (product) => {
  if (!product.available) return 0
  return product.stock === null ? Infinity : product.stock
}

const formatDay = (isoDate) => {
  const [, month, day] = isoDate.split('-')
  return `${day}/${month}`
}

// Texto corto para mostrar en la tienda (o null si no hay nada que avisar).
export const stockLabel = (product) => {
  if (!isPurchasable(product)) {
    const base = product.available ? 'Agotado' : 'No disponible'
    return {
      text: product.restockDate ? `${base}, vuelve el ${formatDay(product.restockDate)}` : base,
      tone: 'out',
    }
  }
  if (product.stock !== null && product.stock <= LOW_STOCK) {
    return { text: product.stock === 1 ? 'Queda 1' : `Quedan ${product.stock}`, tone: 'low' }
  }
  return null
}
