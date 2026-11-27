# Puesta en marcha del panel (se hace una sola vez)

Hace falta una cuenta en [Supabase](https://supabase.com). Los nombres de los menús pueden cambiar un poco con el tiempo.

## 1. Crear el proyecto
1. Creá una cuenta y un **proyecto nuevo** (elegí una región cercana, por ejemplo São Paulo).
2. Anotá la contraseña de la base de datos en un lugar seguro.

## 2. Crear las tablas y las reglas de seguridad
1. Abrí **SQL Editor**.
2. Pegá el contenido completo de `supabase/schema.sql` y tocá **Run**.
3. Comprobá en **Table Editor** que `products` tiene 19 filas, y en **Storage** que existe el bucket `product-images`.

Podés ejecutarlo de nuevo sin problema: no duplica datos.

## 3. Crear al dueño como usuario
1. Andá a **Authentication > Users > Add user** y creá un usuario con el email y la contraseña del dueño. Tildá "Auto Confirm User" para que no pida confirmar el email.
2. En **Authentication > Sign In / Providers**, **desactivá el registro de usuarios nuevos** ("Allow new users to sign up"). Así nadie más puede crear una cuenta.

## 4. Darle permisos de administrador
1. Abrí `supabase/crear-admin.sql` y cambiá `EMAIL_DEL_DUENO@ejemplo.com` por el email del paso anterior.
2. Pegalo en **SQL Editor** y tocá **Run**. Al final tiene que mostrar una fila con ese email.

## 5. Copiar las claves
En **Project Settings > API Keys** (o en el botón **Connect**) copiá:
- La **URL del proyecto** (`https://xxxx.supabase.co`).
- La clave **Publishable** (empieza con `sb_publishable_`). Si tu proyecto es antiguo y solo tiene la clave `anon`, también sirve, pero Supabase la está reemplazando.

**Nunca** uses ni subas la clave "secret" o "service_role".

## 6. Probar en tu compu
1. Copiá `.env.example` como `.env.local` y completá las dos variables.
2. Corré `npm install` y `npm run dev`.
3. Abrí `http://localhost:5173/admin` e ingresá con el usuario del dueño.

## 7. Publicar en Vercel
1. En **Settings > Environment Variables** cargá `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`.
2. Hacé un **Redeploy**: estas variables se incorporan al construir la página, así que no se aplican a despliegues anteriores.

## Lista de comprobación
- [ ] La tienda muestra los 19 productos.
- [ ] `/admin` pide ingresar, y con el usuario del dueño entra.
- [ ] Agregar un producto con foto: aparece en la tienda.
- [ ] Poner stock en 0: se ve "Agotado" y no se puede agregar al carrito.
- [ ] Eliminar el producto de prueba.
- [ ] Probar `/admin` en una ventana de incógnito sin ingresar: solo se ve el login.

## Si algo falla
| Síntoma | Causa probable |
| --- | --- |
| `/admin` dice "Falta conectar la base de datos" | Faltan las variables `VITE_...` (o falta el Redeploy) |
| "Esta cuenta no tiene permisos" | No se ejecutó `crear-admin.sql` con el email correcto |
| La tienda no carga los productos | No se ejecutó `schema.sql`, o las variables son incorrectas |
| Error `42501` / "permission denied" | Falta algún `grant` o regla: volvé a ejecutar `schema.sql` completo |
| No se sube la foto | La sesión venció (cerrá sesión y volvé a entrar) o no existe el bucket `product-images` |

Si Supabase no está configurado, la tienda sigue funcionando con los productos del archivo `src/data/productsData.js`.
