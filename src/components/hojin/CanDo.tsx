import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import { services } from "./data";
import styles from "./hojin.module.css";

export default function CanDo() {
  return (
    <section className={`${styles.section} ${styles.serviceSection}`}>
      <SectionTitle>サービス内容</SectionTitle>

      <div className={styles.serviceGrid}>
        {services.map((service) => (
          <article className={styles.serviceCard} key={service.title}>
            <span className={styles.serviceIcon}>
              <Icon name={service.icon} size={40} />
            </span>
            <h3>{service.title}</h3>
            <p>{service.sub}</p>
          </article>
        ))}
      </div>

      <p className={styles.sectionNote}>
        その他、住まいと暮らしに関するあらゆるお困りごとに対応します。
      </p>
    </section>
  );
}
