import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import ScrollManager from './ScrollManager'
import styles from './Layout.module.css'

function Layout() {
  return (
    <div className={styles.shell}>
      <ScrollManager />
      <a href="#contenido" className="skip-link">
        Ir al contenido
      </a>
      <Header />
      <main id="contenido" className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
