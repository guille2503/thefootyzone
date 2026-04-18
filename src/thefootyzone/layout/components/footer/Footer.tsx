import styles from "./Footer.module.css"

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      
      <div className={styles.top}>
        
        <div className={styles.brand}>
          <h2>THE FOOTTY ZONE</h2>
          <p>Elite soccer training for players who want to improve, compete and stand out.</p>
        </div>

        <div className={styles.links}>
          <h4>Training</h4>
          <a href="#">Private Sessions</a>
          <a href="#">Group Training</a>
          <a href="#">Programs</a>
        </div>

        <div className={styles.links}>
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Testimonials</a>
          <a href="#">Contact</a>
        </div>

        <div className={styles.social}>
          <h4>Follow us</h4>
          <div>
            <a href="#">FB</a>
            <a href="#">IG</a>
          </div>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>© 2026 The Footty Zone. All rights reserved.</p>
      </div>

    </footer>
  )
}
