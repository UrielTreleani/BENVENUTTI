import { useEffect, useMemo, useState } from 'react'
import filterList from '../../data/filterData'
import { IMAGES_BUCKET, removeImage, supabase } from '../../lib/supabase'
import { useProducts } from '../../hooks/useProducts'
import { toWebP } from '../../utils/image'
import styles from './AdminScreen.module.css'

const MAX_FILE_MB = 15

const friendlyError = (error) =>
  error?.code === '42501' || /row-level security|permission/i.test(error?.message ?? '')
    ? 'No tenés permiso para hacer esto. Cerrá sesión y volvé a entrar.'
    : error?.message || 'Ocurrió un error. Probá de nuevo.'

const emptyForm = {
  name: '',
  description: '',
  price: '',
  category: [],
  available: true,
  tracksStock: false,
  stock: '0',
  restockDate: '',
}

const formFromProduct = (product) => ({
  name: product.name,
  description: product.description,
  price: String(product.price),
  category: product.category,
  available: product.available,
  tracksStock: product.stock !== null,
  stock: String(product.stock ?? 0),
  restockDate: product.restockDate ?? '',
})

function ProductForm({ product, onSaved, onCancel }) {
  const { refresh } = useProducts()
  const [form, setForm] = useState(() => (product ? formFromProduct(product) : emptyForm))
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const filePreview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])
  useEffect(
    () => () => {
      if (filePreview) URL.revokeObjectURL(filePreview)
    },
    [filePreview]
  )
  const preview = filePreview ?? product?.img ?? ''

  const setField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const toggleCategory = (value) =>
    setField('category', form.category.includes(value) ? form.category.filter((c) => c !== value) : [...form.category, value])

  const handleFile = (event) => {
    const chosen = event.target.files?.[0] ?? null
    if (chosen && !chosen.type.startsWith('image/')) {
      setError('El archivo tiene que ser una imagen.')
      return
    }
    if (chosen && chosen.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`La imagen pesa demasiado (máximo ${MAX_FILE_MB} MB).`)
      return
    }
    setError('')
    setFile(chosen)
  }

  const validate = () => {
    if (form.name.trim().length < 2) return 'Escribí el nombre del producto.'
    const price = Number(form.price)
    if (form.price === '' || !Number.isInteger(price) || price < 0) return 'El precio tiene que ser un número entero, sin puntos ni comas (por ejemplo 6500).'
    if (!product && !file) return 'Elegí una foto del producto.'
    if (form.tracksStock) {
      const stock = Number(form.stock)
      if (form.stock === '' || !Number.isInteger(stock) || stock < 0) return 'El stock tiene que ser un número entero (0 o más).'
    }
    return ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const problem = validate()
    if (problem) {
      setError(problem)
      return
    }

    setSaving(true)
    setError('')
    let uploadedPath = null

    try {
      let img = product?.img ?? ''

      if (file) {
        const blob = await toWebP(file)
        uploadedPath = `${crypto.randomUUID()}.webp`
        const { error: uploadError } = await supabase.storage
          .from(IMAGES_BUCKET)
          .upload(uploadedPath, blob, { contentType: 'image/webp', cacheControl: '31536000' })
        if (uploadError) throw uploadError
        img = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(uploadedPath).data.publicUrl
      }

      const row = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        img,
        category: form.category,
        available: form.available,
        stock: form.tracksStock ? Number(form.stock) : null,
        restock_date: form.restockDate || null,
      }

      const { error: saveError } = product
        ? await supabase.from('products').update(row).eq('id', product.id)
        : await supabase.from('products').insert(row)

      if (saveError) {
        // Si no se pudo guardar el producto, no dejamos una foto huérfana.
        if (uploadedPath) await supabase.storage.from(IMAGES_BUCKET).remove([uploadedPath])
        throw saveError
      }

      // Si se reemplazó la foto, se borra la anterior.
      if (file && product) await removeImage(product.img).catch(() => {})

      await refresh()
      onSaved()
    } catch (err) {
      setError(friendlyError(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2>{product ? `Editar: ${product.name}` : 'Agregar producto'}</h2>

      <div className="field">
        <label htmlFor="p-name">Nombre</label>
        <input id="p-name" value={form.name} onChange={(e) => setField('name', e.target.value)} />
      </div>

      <div className="field">
        <label htmlFor="p-description">Descripción</label>
        <textarea id="p-description" value={form.description} onChange={(e) => setField('description', e.target.value)} placeholder="Ingredientes, tamaño, porciones..." />
      </div>

      <div className="field">
        <label htmlFor="p-price">Precio (en pesos, solo números)</label>
        <input id="p-price" inputMode="numeric" value={form.price} onChange={(e) => setField('price', e.target.value.trim())} placeholder="6500" />
      </div>

      <div className="field">
        <label htmlFor="p-file">Foto {product ? '(dejala vacía para conservar la actual)' : ''}</label>
        <input id="p-file" type="file" accept="image/*" onChange={handleFile} />
        {preview && <img className={styles.preview} src={preview} alt="Vista previa de la foto" />}
      </div>

      <fieldset className={styles.fieldset}>
        <legend>Categorías</legend>
        {filterList.map((label) => {
          const value = label.toLowerCase()
          return (
            <label key={value} className={styles.check}>
              <input type="checkbox" checked={form.category.includes(value)} onChange={() => toggleCategory(value)} />
              {label}
            </label>
          )
        })}
        <label className={styles.check}>
          <input type="checkbox" checked={form.category.includes('destacado')} onChange={() => toggleCategory('destacado')} />
          Mostrar en la portada (destacado)
        </label>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>Stock</legend>
        <label className={styles.check}>
          <input type="checkbox" checked={form.available} onChange={(e) => setField('available', e.target.checked)} />
          Disponible para pedir
        </label>
        <label className={styles.check}>
          <input type="checkbox" checked={form.tracksStock} onChange={(e) => setField('tracksStock', e.target.checked)} />
          Controlar la cantidad que tengo
        </label>
        {form.tracksStock && (
          <div className="field">
            <label htmlFor="p-stock">Cantidad disponible</label>
            <input id="p-stock" inputMode="numeric" value={form.stock} onChange={(e) => setField('stock', e.target.value.trim())} />
          </div>
        )}
        <div className="field">
          <label htmlFor="p-restock">Vuelve a haber el (opcional, si no hay stock)</label>
          <input id="p-restock" type="date" value={form.restockDate} onChange={(e) => setField('restockDate', e.target.value)} />
        </div>
      </fieldset>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <div className={styles.formActions}>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" className="btn btn-outline" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default ProductForm
