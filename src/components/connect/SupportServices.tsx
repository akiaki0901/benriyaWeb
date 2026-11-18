import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";
import { supportItems } from "./data";
import styles from "./connect.module.css";

export default function SupportServices() {
  return (
    <section className={styles.supportSection}>
      <SectionTitle>コネクトのサポート内容</SectionTitle>

      <div className={styles.supportGrid}>
        {supportItems.map((item) => (
          <article className={styles.supportCard} key={item.title}>
            <span className={styles.supportIcon}>
              <Icon name={item.icon as IconName} size={44} />
            </span>
            <h3>{item.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className={styles.sectionTitle}>
      <span aria-hidden="true" />
      <h2>{children}</h2>
      <span aria-hidden="true" />
    </div>
  );
}
