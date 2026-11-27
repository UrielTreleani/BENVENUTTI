import { createClient } from '@supabase/supabase-js'

// Estas dos claves son públicas por diseño (van en la página). Lo que protege los datos
// son las reglas de seguridad que se crean con supabase/schema.sql.
// NUNCA pongas acá una clave "secret" ni "service_role".
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const isSupabaseConfigured = Boolean(url && key)

// Si faltan las variables, `supabase` es null y la tienda usa src/data/productsData.js como respaldo.
export const supabase = isSupabaseConfigured ? createClient(url, key) : null

export const IMAGES_BUCKET = 'product-images'

// Una foto subida tiene una dirección como .../product-images/<archivo>.webp
export const imagePathFromUrl = (url) => {
  const marker = `/${IMAGES_BUCKET}/`
  const index = (url ?? '').indexOf(marker)
  return index === -1 ? null : url.slice(index + marker.length).split('?')[0]
}

// Borra una foto del almacenamiento (solo si es una foto subida desde el panel; las del proyecto se ignoran).
export async function removeImage(url) {
  const path = imagePathFromUrl(url)
  if (supabase && path) await supabase.storage.from(IMAGES_BUCKET).remove([path])
}
