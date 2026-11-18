import SectionTitle from "./SectionTitle";
import { supportGroups } from "./data";
import styles from "./hojin-detail.module.css";
import Icon from "./Icon";

export default function SupportOverview() {
  return (
    <section className={styles.section}>
      <SectionTitle>プロジェクトホープがサポートできること</SectionTitle>
      <div className={styles.supportGrid}>
        {supportGroups.map((group, groupIndex) => (
          <article className={styles.supportCard} key={group.title}>
            <h3>{group.title}</h3>
            <div className={styles.supportItems}>
              {group.items.map((item, index) => (
                <div key={item.title} className={styles.supportItem}>
                  <Icon name={item.icon} size={40}/>
                  <p>{item.title}</p>
                  {index < group.items.length - 1 && groupIndex < 2 && <b>›</b>}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
