import Link from "next/link";
import type { CaseItem } from "./data";
import styles from "./hojin.module.css";

export default function ZireiCard({
  number,
  title,
  subTitle,
  image,
  tone,
  next,
  items,
}: CaseItem) {
  return (
    <article className={`${styles.caseCard} ${styles[tone]}`}>
      <div className={styles.caseHeading}>
        <em>{number}</em>
        <h3>{title}</h3>
      </div>
      <p className={styles.caseSubtitle}>{subTitle}</p>
      <img src={image} alt="" />

      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {next ? (
        <Link className={styles.caseButton} href={next}>
          詳しく見る <span>→</span>
        </Link>
      ) : (
        <button className={styles.caseButton} type="button">
          詳しく見る <span>→</span>
        </button>
      )}
    </article>
  );
}
