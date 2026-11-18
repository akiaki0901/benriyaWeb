import { consultations } from "./data";
import styles from "./connect.module.css";
import { SectionTitle } from "./SupportServices";

export default function CommonConsultations() {
  return (
    <section className={styles.panelSection}>
      <SectionTitle>よくあるご相談 Q&amp;A</SectionTitle>

      <div className={styles.consultationList}>
        {consultations.map((consultation) => (
          <article
            className={styles.consultationCard}
            key={consultation.question}
          >
            <div className={styles.question}>
              <span>Q</span>
              <h3>{consultation.question}</h3>
            </div>

            <div className={styles.answer}>
              <span>A</span>
              <p>{consultation.answer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
