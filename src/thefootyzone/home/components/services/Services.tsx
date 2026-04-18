import styles from "./Services.module.css"

export const Services = () => {
  return (
    <section className={styles.section}>

      <div className={styles.header}>
        <h2>Training Services</h2>
        <p>
          Choose the training option that fits your goals. Every session is designed 
          to improve technique, confidence and game performance.
        </p>
      </div>

      <div className={styles.grid}>

        {/* 1 SESSION */}
        <div className={styles.card}>
          <h3>Single Session</h3>
          <span className={styles.price}>$85</span>

          <ul>
            <li>✔ 60-minute 1-on-1 training</li>
            <li>✔ Personalized technical drills</li>
            <li>✔ Immediate feedback & corrections</li>
            <li>✔ Focus on specific weaknesses</li>
          </ul>

          <button className={styles.cta}>Book Now</button>
        </div>

        {/* 4 PACK */}
        <div className={styles.cardHighlight}>
          <h3>4 Session Package</h3>
          <span className={styles.price}>$300</span>
          <p className={styles.save}>$75 / session</p>

          <ul>
            <li>✔ Progressive development plan</li>
            <li>✔ Skill tracking over sessions</li>
            <li>✔ Technical + decision-making training</li>
            <li>✔ Better consistency & improvement</li>
          </ul>

          <button className={styles.cta}>Start Training</button>
        </div>

        {/* 8 PACK */}
        <div className={styles.card}>
          <h3>8 Session Package</h3>
          <span className={styles.price}>$540</span>
          <p className={styles.save}>$67.5 / session</p>

          <ul>
            <li>✔ Long-term player development</li>
            <li>✔ Advanced game situation training</li>
            <li>✔ Confidence & performance boost</li>
            <li>✔ Noticeable improvement in matches</li>
          </ul>

          <button className={styles.cta}>Commit Now</button>
        </div>

        {/* GROUP */}
        <div className={styles.card}>
          <h3>Group Training</h3>
          <span className={styles.price}>$45</span>
          <p className={styles.save}>per player</p>

          <ul>
            <li>✔ Small group competitive training</li>
            <li>✔ Game-like scenarios</li>
            <li>✔ Improve decision-making speed</li>
            <li>✔ Fun & high-energy environment</li>
          </ul>

          <button className={styles.cta}>Join a Group</button>
        </div>

      </div>

    </section>
  )
}