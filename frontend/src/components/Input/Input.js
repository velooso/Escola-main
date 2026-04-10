import styles from "./Input.module.css"

function Input({ icon, type, name, placeholder, value, onChange}) {
  return (
    <div className={styles.main}>
      <input 
        className={styles.input_style}
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
        required
        />
      {icon && <span className={styles.icon}>{icon}</span>}
    </div>
  )
}

export default Input;