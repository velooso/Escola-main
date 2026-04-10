import styles from "../Footer/Footer.module.css"

function Footer() {
  
  const year = new Date().getFullYear()

  return( 
    <footer className={styles.footer}>
      <p>© {year} Todos os direitos reservados</p>
    </footer>
  )
}

export default Footer