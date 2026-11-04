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
| Productos, precios, descripciones, categorías | `src/data/productsData.js` |
| Lista de categorías del filtro | `src/data/filterData.js` |
| Colores, tipografías y espaciados | variables al inicio de `src/Styles/global.css` |
| Fotos de productos | carpeta `public/` (formato WebP, hasta ~900 px de ancho) |

Para agregar un producto, copiá una línea de `productsData.js`, cambiale el `id` (único) y subí la foto a `public/`.
Si le agregás la categoría `destacado`, aparece en la portada.

## Estructura

```
src/
  Components/   piezas reutilizables (Header, Footer, Hero, ProductCard, filtros...)
  Screens/      una carpeta por pantalla (inicio, menú, producto, carrito, checkout, 404)
  Contexts/     carrito (se guarda en localStorage)
  hooks/        useCart, useMediaQuery
  utils/        formato de precios y armado del mensaje de WhatsApp
  data/         productos y categorías
  Styles/       estilos globales y variables
```

## Próximos pasos sugeridos

1. Reemplazar descripciones y fotos provisorias por las reales.
2. Pasar los productos a una base de datos (Supabase) para poder editarlos sin tocar código.
3. Sumar cobro online (Mercado Pago) con un backend que cree la preferencia de pago.
