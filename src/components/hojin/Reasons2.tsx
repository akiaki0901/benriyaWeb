import Icon from "./Icon";
import { reasons } from "./data";
import styles from "./hojin.module.css";

export default function Reasons2() {
  return (
    <section className={styles.reasons}>
      {reasons.map((reason) => (
        <article className={styles.reason} key={reason.title}>
          <Icon name={reason.icon} size={42} />
          <h3>{reason.title}</h3>
          <p>{reason.text}</p>
        </article>
      ))}
    </section>
  );
}
