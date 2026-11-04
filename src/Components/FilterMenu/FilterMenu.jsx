import { formatPrice } from '../../utils/format'
import styles from './FilterMenu.module.css'

function FilterMenu({ id, open, categories, selected, onToggle, price, maxPrice, onPriceChange, onClear, hasFilters }) {
  return (
    <aside id={id} className={`${styles.panel} ${open ? styles.open : ''}`} aria-label="Filtros">
      <div className={styles.head}>
        <h2>Filtros</h2>
        {hasFilters && (
          <button type="button" className={styles.clear} onClick={onClear}>
            Quitar filtros
          </button>
        )}
      </div>

      <fieldset className={styles.group}>
        <legend>Categorías</legend>
        {categories.map((category) => (
          <label key={category.value} className={styles.check}>
            <input
              type="checkbox"
              checked={selected.includes(category.value)}
              onChange={() => onToggle(category.value)}
            />
            {category.label}
          </label>
        ))}
      </fieldset>

      <div className={styles.group}>
        <label htmlFor="precio-maximo" className={styles.legend}>
          Precio máximo
        </label>
        <input
          id="precio-maximo"
          type="range"
          min={0}
          max={maxPrice}
          step={500}
          value={price}
          onChange={(event) => onPriceChange(Number(event.target.value))}
          className={styles.slider}
        />
        <output htmlFor="precio-maximo" className={styles.price}>
          Hasta {formatPrice(price)}
        </output>
      </div>
    </aside>
  )
}

export default FilterMenu
