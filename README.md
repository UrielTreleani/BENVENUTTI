# Benvenutti

Tienda online de Benvenutti (panes, viandas, postres y ensaladas de fruta). Hecha con React, Vite y React Router.
Los pedidos se arman en el carrito y se envían por WhatsApp.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # versión para producción (carpeta dist)
npm run lint     # revisión de código
```

## Dónde cambiar cosas

| Qué | Dónde |
| --- | --- |
| Teléfono, mail, horarios, zonas de entrega | `src/config.js` |
| Productos, precios, fotos y stock | Panel `/admin` (guardado en Supabase). `src/data/productsData.js` es solo respaldo |
| Lista de categorías del filtro | `src/data/filterData.js` |
| Colores, tipografías y espaciados | variables al inicio de `src/Styles/global.css` |
| Fotos de productos | carpeta `public/` (formato WebP, hasta ~900 px de ancho) |

Para agregar un producto, copiá una línea de `productsData.js`, cambiale el `id` (único) y subí la foto a `public/`.
Si le agregás la categoría `destacado`, aparece en la portada.

## Administración de productos y stock

El dueño maneja productos, fotos y stock desde `/admin` (sin link en la tienda), con email y contraseña.
Los datos viven en Supabase. Guías:

- [`docs/como-funciona.md`](docs/como-funciona.md): explicación sencilla de cómo funciona todo.
- [`docs/puesta-en-marcha.md`](docs/puesta-en-marcha.md): pasos de configuración (una sola vez).
- [`docs/guia-del-dueno.md`](docs/guia-del-dueno.md): uso diario del panel.

Variables necesarias (ver `.env.example`): `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`.
Sin ellas, la tienda usa `src/data/productsData.js` como respaldo.

## Estructura

```
src/
  Components/   piezas reutilizables (Header, Footer, Hero, ProductCard, filtros...)
  Screens/      una carpeta por pantalla (inicio, menú, producto, carrito, checkout, 404)
  Contexts/     productos (Supabase) y carrito (se guarda en localStorage)
  lib/          conexión con Supabase
  hooks/        useCart, useMediaQuery
  utils/        formato de precios y armado del mensaje de WhatsApp
  data/         productos y categorías
  Styles/       estilos globales y variables
```

## Próximos pasos sugeridos

1. Reemplazar descripciones y fotos provisorias por las reales.
2. Descontar el stock automáticamente al confirmar pedidos (hoy se hace a mano desde el panel).
3. Sumar cobro online con un backend, si más adelante se necesita.
