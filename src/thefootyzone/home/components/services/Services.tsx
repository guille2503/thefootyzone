import { useState } from "react"
import styles from "./Services.module.css"

export const Services = () => {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handleSelect = (plan : any) => {
    setSelectedPlan(plan)
  }

  const handleContinue = () => {
    if (!selectedPlan) return

    // 🔥 ejemplo navegación (puedes cambiar)
    window.location.href = `/register?plan=${selectedPlan}`
  }


  return (
    
    <section className={styles.section}>

      <div className={styles.header}>
        <h2>Training Services</h2>
        <p>
          Every session focuses on complete player development — from technical ability 
          to decision-making and game intelligence.
        </p>
      </div>

      {/* 🔥 LO QUE INCLUYE TODOS */}
      <div className={styles.includes}>
        <p>All training sessions include:</p>
        <ul>
          <li>Ball Mastery</li>
          <li>Dribbling</li>
          <li>Receiving</li>
          <li>Passing</li>
          <li>Finishing</li>
          <li>Awareness</li>
          <li>Turning</li>
          <li>Speed of Play</li>
          <li>Technical Development</li>
        </ul>
      </div>

      <div className={styles.grid}>

        {/* SINGLE */}
        <div 
          className={`${styles.card} ${selectedPlan === "single" ? styles.active : ""}`}
          onClick={() => handleSelect("single")}>
          <h3>Single Session</h3>
          <span className={styles.price}>$85</span>

          <p className={styles.description}>
            Perfect for evaluating level and working on specific details.
          </p>

          <ul>
            <li>✔ 60-minute session</li>
            <li>✔ Immediate corrections</li>
            <li>✔ Focus on key improvements</li>
          </ul>
        </div>

        {/* 4 PACK */}
        <div 
          className={`${styles.cardHighlight} ${selectedPlan === "4pack" ? styles.active : ""}`}
          onClick={() => handleSelect("4pack")}>
          <span className={styles.badge}>Most Popular</span>
          <h3>4 Session Package</h3>
          <span className={styles.price}>$300</span>
          <p className={styles.save}>$75 / session</p>

          <p className={styles.description}>
            Build consistency and start seeing real progress.
          </p>

          <ul>
            <li>✔ Skill progression tracking</li>
            <li>✔ Improved confidence</li>
            <li>✔ Better game understanding</li>
          </ul>
        </div>

        {/* 8 PACK */}
         <div 
          className={`${styles.card} ${selectedPlan === "8pack" ? styles.active : ""}`}
          onClick={() => handleSelect("8pack")}>
          <h3>8 Session Package</h3>
          <span className={styles.price}>$540</span>
          <p className={styles.save}>$67.5 / session</p>

          <p className={styles.description}>
            Long-term development with noticeable performance improvement.
          </p>

          <ul>
            <li>✔ Advanced decision-making</li>
            <li>✔ Faster speed of play</li>
            <li>✔ Match performance impact</li>
          </ul>

        </div>

        {/* GROUP */}
        <div 
          className={`${styles.card} ${selectedPlan === "group" ? styles.active : ""}`}
          onClick={() => handleSelect("group")}>
          <h3>Group Training</h3>
          <span className={styles.price}>$45</span>
          <p className={styles.save}>per player</p>

          <p className={styles.description}>
            Competitive environment to apply skills in real situations.
          </p>

          <ul>
            <li>✔ Game-like scenarios</li>
            <li>✔ Faster decision-making</li>
            <li>✔ High-energy sessions</li>
          </ul>
        </div>

      </div>

      <button
        className={`${styles.mainCTA} ${!selectedPlan ? styles.disabled : ""}`}
        onClick={handleContinue}
        disabled={!selectedPlan}
      >
        {selectedPlan ? "Continue to Registration" : "Select a Plan"}
      </button>

    </section>
  )
}