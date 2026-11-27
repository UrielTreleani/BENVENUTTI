// Achica la foto y la convierte a WebP en el navegador, antes de subirla.
// Así el dueño puede subir la foto del celular sin preocuparse por el peso.
export async function toWebP(file, maxSize = 900, quality = 0.8) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality))
  if (!blob) throw new Error('No se pudo procesar la imagen. Probá con otra foto.')
  return blob
}
