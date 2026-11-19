import { benefits } from "./data";
import styles from "./connect.module.css";
import { SectionTitle } from "./SupportServices";

export default function Benefits() {
  return (
    <section className={styles.panelSection}>
      <SectionTitle>連携のメリット</SectionTitle>

      <div className={styles.benefits}>
        <div className={styles.benefitText}>
          <ul className={styles.checkList}>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>

        <img
          className={styles.benefitImage}
          src="/img-connect/connect-team.webp"
          alt="相談しながら連携するスタッフ"
        />
      </div>
    </section>
  );
}
