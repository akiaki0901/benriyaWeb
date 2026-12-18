import Icon from "./Icon";
import styles from "./hojin.module.css";

const features = [
  { icon: "phone" as const, title: "迅速対応", text: "最短即日対応" },
  {
    icon: "people" as const,
    title: "ワンストップ対応",
    text: "まとめてお任せ",
  },
  {
    icon: "heart" as const,
    title: "福祉の現場に寄り添う",
    text: "安心のサポート",
  },
];

export default function TopContent() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroPhoto} aria-hidden="true" />

      <div className={styles.heroContent}>
        <p className={styles.heroBrand}>施設総合サービス アトラス</p>
        <h1 className="sr-only">法人・福祉施設向けサポート｜施設総合サービス アトラス</h1>
        <p className={styles.heroCatchphrase}>
          福祉の現場を、
          <br />
          もっとスムーズに。
        </p>

        <div className={styles.heroLead}>
          「誰に頼めばいいかわからない。」
          <br />
          そんな困りごとに、私たちが力を合わせます。
        </div>

        <p className={styles.heroCopy}>
          施設・ケアマネジャー・民生委員・自治体・士業など、
          <br />
          福祉に携わる皆さまのパートナーとして、
          <br />
          住まいと暮らしのあらゆるお困りごとをサポートします。
        </p>

        <div className={styles.heroFeatures}>
          {features.map((feature) => (
            <div className={styles.heroFeature} key={feature.title}>
              <Icon name={feature.icon} size={32} />
              <div>
                <b>{feature.title}</b>
                <small>{feature.text}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.heroCircle}>
        <small>ご相談・お見積り</small>
        <strong>無料</strong>
        <span>迅速対応</span>
        <span>ワンストップ対応</span>
      </div>

      <div className={styles.heroBottom}>
        住まいと暮らしの工務店として、必要なサービスを組み合わせ、解決までサポートします。
      </div>
    </section>
  );
}
