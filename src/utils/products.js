import productList from '../data/productsData'

// Convierte una fila de la base de datos en el formato que usa la tienda.
export const mapRow = (row) => ({
  id: String(row.id),
  name: row.name,
  description: row.description ?? '',
  price: row.price,
  img: row.img,
  category: row.category ?? [],
  available: row.available,
  stock: row.stock, // null = sin control de cantidad
  restockDate: row.restock_date, // 'AAAA-MM-DD' o null
})

// Respaldo: productos del archivo local (se usan solo si Supabase no está configurado).
export const localProducts = productList.map((product) => ({
  ...product,
  available: true,
  stock: null,
  restockDate: null,
}))
