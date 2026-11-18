import Icon from "./Icon";
import { services } from "./data";
import styles from "./connect.module.css";
import { SectionTitle } from "./SupportServices";

export default function Services() {
  return (
    <section className={styles.panelSection}>
      <SectionTitle>サービス内容</SectionTitle>

      <div className={styles.serviceGrid}>
        {services.map((service, index) => (
          <article className={styles.serviceCard} key={service.title}>
            <span className={styles.cardNumber}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={styles.serviceIcon}>
              <Icon name={service.icon} size={31} />
            </span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.explanation}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
