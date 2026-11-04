import { Link } from 'react-router-dom'
import { whatsappLink } from '../../utils/whatsapp'
import styles from './Hero.module.css'

const categories = [
  { label: 'Panes', value: 'panes' },
  { label: 'Viandas', value: 'viandas' },
  { label: 'Postres', value: 'postres' },
  { label: 'Ensaladas de fruta', value: 'ensaladas de fruta' },
]

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1>Sabores que te hacen sonreír</h1>
          <p>Helados, ensaladas de fruta, panes caseros y mucho más.</p>
          <div className={styles.actions}>
            <Link to="/menu" className="btn btn-primary">
              Ver el menú
            </Link>
            <a
              className={`btn ${styles.ghost}`}
              href={whatsappLink('Hola, quisiera hacer un pedido')}
              target="_blank"
              rel="noreferrer"
            >
              Pedir por WhatsApp
            </a>
          </div>
        </div>
        <div className={styles.arch}>
          <img
            src="/hero-img.webp"
            alt="Budín individual con cobertura blanca y chocolate rallado"
            width="675"
            height="900"
            fetchPriority="high"
          />
        </div>
      </div>

      <nav className={styles.strip} aria-label="Categorías">
        <ul className={`container ${styles.stripList}`}>
          {categories.map((category) => (
            <li key={category.value}>
              <Link to={`/menu?cat=${encodeURIComponent(category.value)}`}>{category.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

export default Hero
