import type { ComponentProps } from "react";
import Icon from "./Icon";
import styles from "./atlas-sections.module.css";

type IconName = ComponentProps<typeof Icon>["name"];

const reasons: { icon: IconName; title: string; text: string }[] = [
  { icon: "handshake", title: "ワンストップ対応", text: "外注先の手配を一括で受け、窓口ひとつで完結します。" },
  { icon: "good", title: "幅広い対応力", text: "清掃・家財整理・引っ越し・修繕まで多様なご依頼に対応。" },
  { icon: "people", title: "介護の知識と現場理解", text: "介護の現場を理解したスタッフが、安心して対応。" },
  { icon: "document", title: "柔軟で適正な価格", text: "ご予算やご依頼内容に応じて、無理のない最適なプランをご提案。" },
  { icon: "network", title: "信頼できる専門ネットワーク", text: "提携する専門業者との連携により、高品質で確実な対応を実現。" },
];

export default function Reasons1() {
  return (
    <section className={`${styles.section} ${styles.reasons}`} aria-labelledby="atlas-reasons">
      <header className={`${styles.heading} ${styles.facility}`}>
        <p className={styles.eyebrow}>REASON</p>
        <h2 id="atlas-reasons">アトラスが選ばれる理由</h2>
        <p>施設のさまざまなお困りごとを、ワンストップで解決します。</p>
      </header>
      <ol className={styles.reasonGrid}>
        {reasons.map(({ icon, title, text }, index) => (
          <li className={styles.reason} key={title}>
            <span className={styles.icon}><Icon name={icon} size={42} /></span>
            {/*<span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>*/}
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
