import SectionTitle from "./SectionTitle";
import ZireiCard from "./ZireiCard";
import { cases } from "./data";
import styles from "./hojin.module.css";

export default function Zirei() {
  return (
    <section className={styles.section}>
      <SectionTitle note="（どんな場面でもご相談ください）">
        活用事例
      </SectionTitle>

      <div className={styles.caseGrid}>
        {cases.map((item) => (
          <ZireiCard key={item.number} {...item} />
        ))}
      </div>
    </section>
  );
}
