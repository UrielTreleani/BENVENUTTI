import styles from './QuantityStepper.module.css'

function QuantityStepper({ value, onChange, min = 1, max = Infinity, label = 'Cantidad' }) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Quitar uno">
        <i className="bi bi-dash-lg" aria-hidden="true"></i>
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Agregar uno">
        <i className="bi bi-plus-lg" aria-hidden="true"></i>
      </button>
    </div>
  )
}

export default QuantityStepper
