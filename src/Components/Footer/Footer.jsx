import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS } from '../../config'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { whatsappLink } from '../../utils/whatsapp'
import styles from './Footer.module.css'

// En celular cada sección se despliega con un toque; en pantallas grandes se ve todo abierto.
function FooterSection({ title, children }) {
  const [open, setOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 900px)')
  const listId = useId()

  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>
        {isDesktop ? (
          title
        ) : (
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((value) => !value)}
          >
            {title}
            <i className={`bi bi-chevron-down ${open ? styles.chevronOpen : ''}`} aria-hidden="true"></i>
          </button>
        )}
      </h3>
      <div id={listId} className={`${styles.list} ${open ? styles.listOpen : ''}`}>
        {children}
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={`container ${styles.content}`}>
        <div className={styles.brand}>
          <img src="/logo-wordmark-claro.webp" alt="Benvenutti" width="507" height="164" loading="lazy" />
          <p className={styles.tagline}>{BUSINESS.tagline}</p>
        </div>

        <FooterSection title="Menú">
          <Link to="/menu?cat=ensaladas%20de%20fruta">Ensaladas de fruta</Link>
          <Link to="/menu?cat=postres">Postres</Link>
          <Link to="/menu?cat=viandas">Viandas</Link>
          <Link to="/menu">Ver todo el menú</Link>
        </FooterSection>

        <FooterSection title="Zonas de entrega">
          {BUSINESS.zones.map((zone) => (
            <span key={zone}>{zone}</span>
          ))}
        </FooterSection>

        <FooterSection title="Contacto">
          <a href={whatsappLink('Hola, quisiera hacer un pedido')} target="_blank" rel="noreferrer">
            WhatsApp: {BUSINESS.whatsappDisplay}
          </a>
          <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          <span>{BUSINESS.hours}</span>
        </FooterSection>
      </div>

      <div className={`container ${styles.legal}`}>
        <small>© {new Date().getFullYear()} Benvenutti</small>
      </div>
    </footer>
  )
}

export default Footer
