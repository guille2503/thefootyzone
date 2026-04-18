import styles from "./About.module.css"

export const About = () => {
  return (
    <section className={styles.section}>

      <div className={styles.container}>

        <div className={styles.image}>
          <img src="/about.jpg" alt="Coach training players" />
        </div>

        <div className={styles.content}>
          <h2>About The Footty Zone</h2>

          <p>
            At The Footty Zone, training goes beyond drills. Every session is built to develop
            confident, intelligent and technically sharp players who can perform under pressure.
          </p>

          <p>
            Coach Santi brings energy, structure and a deep understanding of the game,
            helping each player improve not only their skills, but their mindset and decision-making.
          </p>

          <ul>
            <li>✔ Personalized training approach</li>
            <li>✔ Focus on real game situations</li>
            <li>✔ Confidence and mental development</li>
          </ul>

          <button className={styles.cta}>
            Start Training Today
          </button>
        </div>

      </div>

    </section>
  )
}