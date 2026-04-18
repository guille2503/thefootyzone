import styles from "./Testimonial.module.css"

export const Testimonials = () => {
  return (
    <section className={styles.section}>
      
      <h2>What Families Are Saying</h2>
      <p className={styles.subtitle}>
        Real players. Real progress. Real results.
      </p>

      <div className={styles.grid}>

        {/* CARD 1 */}
        <div className={styles.card}>
          <p>
            “I’ve been training with Coach Santiago for a while now and I can honestly 
            say I’ve improved. His sessions are intense, focused and always clear. 
            You feel the progress and leave every session better than you arrived.”
          </p>

          <div className={styles.user}>
            <div>
              <strong>Alejo F.</strong>
              <span>Player</span>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className={styles.card}>
          <p>
            “Santi is energetic, passionate and extremely detail-oriented. 
            Natalia has improved her first touch, control and shooting significantly. 
            Every session has purpose and real impact.”
          </p>

          <div className={styles.user}>
            <div>
              <strong>Christian R.</strong>
              <span>Parent</span>
            </div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className={styles.card}>
          <p>
            “The expertise and innovation Coach Santi brings to every session is 
            unmatched. He helps players grow not only physically but mentally. 
            Highly recommended for any level.”
          </p>

          <div className={styles.user}>
            <div>
              <strong>Sara S.</strong>
              <span>Player & Coach</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  )
}