import styles from "./Header.module.css"


export const Header = () => {
  return (
    <div className={styles.hero}>
        <nav className={styles.redesSociales}>
            <a href="#"><i className={styles.fabfafacebook}></i></a>
            <a href="#"><i className={styles.fabfainstagram}></i></a>
        </nav>
        <div className={styles.informacionEvento}>
            <h1 className={styles.nombreSitio}>Footty Zone</h1>
            <p className={styles.slogan}>
            Train Like a Pro <span>• Private & Group Sessions</span>
            </p>
        </div>
    </div>

  )
}
