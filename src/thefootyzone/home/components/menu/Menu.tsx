import { useState } from "react"
import styles from "./Menu.module.css"

export const Menu = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        {/* LOGO */}
        <div className={styles.logo}>
            TheFoottyZone
        </div>

        {/* HAMBURGER */}
        <div 
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* NAV */}
        <nav className={`${styles.nav} ${open ? styles.open : ""}`}>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#" className={styles.ctaNav}>Reservation</a>
        </nav>

      </div>
    </header>
  )
}