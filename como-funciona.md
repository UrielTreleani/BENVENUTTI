# Cómo funciona la tienda y el panel del dueño

## La idea en una frase

La tienda es como un local con **vidriera** y **trastienda**: los clientes miran la vidriera (la página web) y el dueño entra por una **puerta privada** (`/admin`) para cambiar lo que se muestra, sin tocar código.

## Las tres piezas

```
   CLIENTE                         BASE DE DATOS                      DUEÑO
 (la tienda)                       (Supabase)                        (/admin)

 Mira productos  ───── lee ────►   Productos, precios,   ◄── escribe ──  Agrega, edita,
 Arma el carrito                   stock y fotos                         pausa, elimina
 Pide por WhatsApp                 (el "cuaderno central")               y maneja el stock
                                                                         (con email y contraseña)
```

1. **La tienda:** lo que ve el cliente. No guarda nada por su cuenta: cada vez que alguien la abre, pide la lista de productos a la base de datos.
2. **La base de datos (Supabase):** el cuaderno central donde viven los productos, el stock y las fotos. Es un servicio externo, que tiene un plan gratuito para empezar.
3. **El panel (`/admin`):** una pantalla aparte, solo para el dueño. Para entrar hay que ingresar con email y contraseña.

## Qué pasa en cada situación

**Un cliente abre la tienda.** La página le pide los productos a la base de datos y los muestra. Los productos sin stock aparecen con una etiqueta ("Agotado", "No disponible", o "Quedan 3") y el botón de agregar queda desactivado.

**El dueño agrega un producto.** Entra a `/admin`, completa nombre, precio, descripción y foto, y toca Guardar. La foto se achica y se convierte a un formato liviano (WebP) en su propio navegador antes de subirse. Al instante, el producto aparece en la tienda para todos.

**El dueño actualiza el stock.** En la tarjeta del producto usa los botones − y + para sumar o restar unidades, o "Pausar" para dejarlo no disponible. Si el stock llega a 0, la tienda lo marca como agotado. Si cargó una fecha de reposición, el cliente ve "vuelve el 12/12".

**Un cliente hace un pedido.** El carrito no deja pedir más unidades que el stock. El pedido se arma y se envía por WhatsApp, como antes.

## Sobre el stock

| Opción en el panel | Qué ve el cliente |
| --- | --- |
| Disponible + sin control de cantidad | El producto normal, siempre se puede pedir |
| Disponible + stock de 12 | El producto normal |
| Disponible + stock de 3 | Etiqueta "Quedan 3" |
| Stock en 0 | "Agotado" (con "vuelve el ..." si hay fecha) y no se puede pedir |
| Pausado ("No disponible") | "No disponible" y no se puede pedir |

> **Importante:** el stock **no se descuenta solo** cuando alguien pide por WhatsApp, porque la tienda no se entera de si la venta se concretó. El dueño tiene que restar las unidades a mano (botón −) cuando confirma un pedido.

## Por qué no puede entrar cualquiera

La seguridad tiene varias capas, y la importante **no es** que el link esté escondido:

1. **El link no aparece en ningún lado** de la tienda y la pantalla le pide a Google que no la indexe. Esto es solo discreción: si alguien adivina `/admin`, llega a la pantalla.
2. **Login:** sin email y contraseña no se ve nada del panel. Los registros públicos están desactivados: solo existe la cuenta que creó el dueño.
3. **Reglas en la base de datos (la protección real):** aunque alguien intentara saltarse la pantalla y hablarle directo a la base de datos, esta solo acepta cambios de usuarios que figuren en la lista de administradores. Todos pueden *ver* productos, pero solo un administrador puede *modificarlos*.

Las claves que usa la página (la URL del proyecto y la clave "publishable") son públicas a propósito: no sirven para modificar nada sin las reglas de arriba. Lo que **nunca** hay que poner en el código ni subir a GitHub es la clave "secret" de Supabase.

## Mapa de archivos

| Archivo | Para qué sirve |
| --- | --- |
| `supabase/schema.sql` | Crea la base de datos, las reglas de seguridad y carga los productos actuales (se ejecuta una vez) |
| `supabase/crear-admin.sql` | Convierte al dueño en administrador (se ejecuta una vez) |
| `src/lib/supabase.js` | Conexión con Supabase |
| `src/Contexts/ProductsProvider.jsx` | Carga los productos y los comparte con toda la página |
| `src/utils/stock.js` | Las reglas del stock ("¿se puede comprar?", etiquetas) |
| `src/Contexts/CartProvider.jsx` | El carrito, ahora limitado por el stock |
| `src/Screens/AdminScreen/` | El panel: login, tarjetas de productos y formulario |
| `src/data/productsData.js` | Respaldo: se usa solo si Supabase no está configurado |

## Límites actuales

- El stock se descuenta a mano (ver arriba).
- Cada producto es una sola variante (sin tamaños ni sabores).
- Hay una cuenta de administrador; se pueden sumar más repitiendo `crear-admin.sql`.
- Revisá las condiciones del plan gratuito de Supabase (límites de uso y pausas por inactividad) en su sitio.
