import Link from "next/link";
import Icon from "./Icon";
import styles from "./hojin.module.css";

export default function ContactCTA() {
  return (
    <section className={styles.cta}>
      <div className={styles.ctaPhoto} aria-hidden="true" />
      <div className={styles.ctaMessage}>
        <h2>困ったら、まずプロジェクトホープ。</h2>
        <p>どんな小さなことでも、まずはご相談ください。</p>
        <div className={styles.ctaPoints}>
          <span>ご相談・お見積り無料</span>
          <span>最短即日対応</span>
          <span>まとめてお任せ</span>
          <span>秘密厳守</span>
        </div>
      </div>
      <div className={styles.ctaContact}>
        <div className={styles.ctaTel}>
          <Icon name="phone" size={31} />
          <strong>072-766-3998</strong>
        </div>
        <small>受付時間 9:00〜18:00（年中無休）</small>
        
        <Link href="/reservation" >
          <button className={styles.contactButton }>
            <Icon name="mail" size={21} />
            お問い合わせはこちら
          </button>
        </Link>
      </div>
    </section>
  );
}
