import SectionTitle from "./SectionTitle";
import { steps } from "./data";
import styles from "./hojin.module.css";

export default function RequestFlow() {
  return (
    <section className={styles.section}>
      <SectionTitle>ご依頼の流れ</SectionTitle>
      <div className={styles.flowGrid}>
        {steps.map((step, index) => (
          <article className={styles.flowStep} key={step.n}>
            <div className={styles.flowHead}>
              <b>{step.n}</b>
              <h3>{step.title}</h3>
            </div>
            <p>{step.text}</p>
            {index < steps.length - 1 && (
              <span className={styles.flowArrow} aria-hidden="true">
                ›
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
