import styles from './AboutUs.module.css'

function AboutUs() {
  return (
    <section className={styles.section} id="about-us">
      <div className={`container ${styles.inner}`}>
        <img
          className={styles.logo}
          src="/logo.webp"
          alt="Benvenutti: panes, helados, almuerzos y postres"
          width="507"
          height="333"
          loading="lazy"
        />
        <div className={styles.text}>
          <h2>Nosotros</h2>
          <p>
            Somos un negocio que hace todo con amor y cree que no hay mayor acto de amor que
            servirle comida al otro. Por eso, en Benvenutti trabajamos siempre con primera calidad,
            para traer a tu mesa lo mejor de la gastronomía.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
