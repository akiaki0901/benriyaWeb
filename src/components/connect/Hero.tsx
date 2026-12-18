import styles from "./connect.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroImage} aria-hidden="true" />

      <div className={styles.heroCopy}>
        <h1 className="sr-only">居宅支援事業所コネクト｜ケアプラン・介護保険のご相談</h1>
        <p className={styles.heroCatchphrase}>
          ケアマネジャーの皆さまと
          <br />
          つながり、支え合うパートナーに。
        </p>

        <p className={styles.heroDescription}>
          ケアプラン作成や介護保険の手続き、
          <br />
          地域資源との連携をサポートします。
        </p>
      </div>
    </section>
  );
}
