import styles from "./Gallery.module.css"

export const Gallery = () => {
  return (
    <section className={styles.section}>
      
      <h2>Training Moments</h2>
      <p className={styles.subtitle}>
        Real sessions. Real work. Real improvement.
      </p>

      <div className={styles.grid}>

        <div className={styles.card}>
          <img src="/galeria1.jpg" alt="training 1" />
          <div className={styles.overlay}>
            <p>Consistency builds champions</p>
          </div>
        </div>

        <div className={styles.card}>
          <img src="/galeria2.jpg" alt="training 2" />
          <div className={styles.overlay}>
            <p>Train like a baller ⚽🔥</p>
          </div>
        </div>

        <div className={styles.card}>
          <img src="/galeria3.jpg" alt="training 3" />
          <div className={styles.overlay}>
            <p>Work. Focus. Improve.</p>
          </div>
        </div>

      </div>

    </section>
  )
}

