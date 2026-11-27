// Con Supabase configurado, los productos se leen de la base de datos y se editan desde /admin.
// Este archivo queda como RESPALDO (si Supabase no está configurado) y como fuente del SQL inicial
// (supabase/schema.sql). Cambiarlo no modifica los productos de la base de datos.
//
// TODO: reemplazar las descripciones por las reales (ingredientes, tamaños, porciones)
// y las fotos repetidas por fotos propias de cada producto.
// Las categorías van en minúsculas y deben coincidir con las de filterData.js
// ("destacado" hace que el producto aparezca en la portada).

const productList = [
  { id: '1', name: 'Media docena de bagels', description: 'Bagels, media docena.', price: 2000, img: '/bagel.webp', category: ['salado', 'panes'] },
  { id: '2', name: '1/4 de pan saborizado', description: 'Cuarto de pan saborizado.', price: 1500, img: '/bread.webp', category: ['salado', 'panes'] },
  { id: '3', name: 'Milanesa con papas fritas y huevo frito', description: 'Vianda de milanesa con papas fritas y huevo frito.', price: 6000, img: '/breaded-cutlet-with-fries-and-fried-egg.webp', category: ['destacado', 'viandas', 'salado'] },
  { id: '4', name: 'Albóndigas de pollo con puré', description: 'Vianda de albóndigas de pollo con puré.', price: 6000, img: '/chicken-meatballs.webp', category: ['viandas', 'salado'] },
  { id: '5', name: 'Pollo a la crema con papas', description: 'Vianda de pollo a la crema con papas.', price: 6500, img: '/chicken-with-potatoes.webp', category: ['viandas', 'salado'] },
  { id: '6', name: 'Chocotortas', description: 'Postres de chocotorta individuales.', price: 3000, img: '/chocotorta.webp', category: ['destacado', 'postres', 'dulce'] },
  { id: '7', name: 'Flan casero', description: 'Flan casero con caramelo.', price: 10000, img: '/flan.webp', category: ['postres', 'dulce'] },
  { id: '8', name: 'Ensalada de frutas', description: 'Ensalada de frutas.', price: 2500, img: '/fruit-salad.webp', category: ['destacado', 'ensaladas de fruta', 'dulce'] },
  { id: '9', name: 'Ensalada de frutas dietética', description: 'Ensalada de frutas, versión dietética.', price: 2500, img: '/fruit-salad-diet.webp', category: ['destacado', 'ensaladas de fruta', 'dulce'] },
  { id: '10', name: 'Lasagna', description: 'Vianda de lasagna.', price: 6500, img: '/lasagna.webp', category: ['destacado', 'viandas', 'salado'] },
  { id: '11', name: 'Budines', description: 'Budines.', price: 8000, img: '/loaf-cake.webp', category: ['destacado', 'dulce', 'budines'] },
  { id: '12', name: 'Malfatti', description: 'Vianda de malfatti.', price: 6500, img: '/malfatti.webp', category: ['viandas', 'salado'] },
  { id: '13', name: 'Carne con arroz agridulce', description: 'Vianda de carne con arroz agridulce.', price: 6500, img: '/meat-with-rice.webp', category: ['destacado', 'viandas', 'salado'] },
  { id: '14', name: '1/4 de pancitos saborizados', description: 'Cuarto de pancitos saborizados.', price: 2000, img: '/savory-bread.webp', category: ['destacado', 'panes', 'salado'] },
  { id: '15', name: 'Pan dulce', description: 'Pan dulce.', price: 6000, img: '/sweet-bread.webp', category: ['dulce', 'panes'] },
  { id: '16', name: 'Budín de pan', description: 'Budín de pan.', price: 8000, img: '/sweet-bread.webp', category: ['dulce', 'budines'] },
  { id: '17', name: '1/2 docena de donas', description: 'Media docena de donas.', price: 6000, img: '/sweet-bread.webp', category: ['dulce', 'panes'] },
  { id: '18', name: '1/2 docena de donas especiales', description: 'Media docena de donas especiales.', price: 9000, img: '/sweet-bread.webp', category: ['dulce', 'panes'] },
  { id: '19', name: 'Docena de pizzetas', description: 'Pizzetas, una docena.', price: 2500, img: '/savory-bread.webp', category: ['salado', 'panes'] },
]

export default productList
