import { Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import MenuScreen from './Screens/MenuScreen/MenuScreen'
import ProductScreen from './Screens/ProductScreen/ProductScreen'
import CartScreen from './Screens/CartScreen/CartScreen'
import CheckoutScreen from './Screens/CheckoutScreen/CheckoutScreen'
import AdminScreen from './Screens/AdminScreen/AdminScreen'
import NotFoundScreen from './Screens/NotFoundScreen/NotFoundScreen'

function App() {
  return (
    <Routes>
      {/* Panel del dueño: sin Header ni Footer y sin ningún link desde la tienda */}
      <Route path="/admin" element={<AdminScreen />} />
      <Route element={<Layout />}>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/menu" element={<MenuScreen />} />
        <Route path="/producto/:id_product" element={<ProductScreen />} />
        <Route path="/carrito" element={<CartScreen />} />
        <Route path="/checkout" element={<CheckoutScreen />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Route>
    </Routes>
  )
}

export default App
