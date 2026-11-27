import type { ComponentProps } from "react";
import Icon from "./Icon";
import styles from "./atlas-sections.module.css";

type IconName = ComponentProps<typeof Icon>["name"];

const services: { image: string; icon: IconName; title: string; text: string }[] = [
  {
    image: "cleaning",
    icon: "clean",
    title: "清掃・クリーニング",
    text: "居室の退去清掃から、エアコンの分解洗浄、施設内の定期清掃まで対応します。",
  },
  {
    image: "sorting",
    icon: "home",
    title: "家財整理・遺品整理",
    text: "入居・退去に伴う家財の仕分け、遺品整理や不用品の処分まで丁寧に対応します。",
  },
  {
    image: "moving",
    icon: "truck",
    title: "入退去時の引っ越し",
    text: "ご自宅から施設への入居や、施設間の移動など、引っ越しをトータルサポートします。",
  },
  {
    image: "escort",
    icon: "people",
    title: "介護保険外サービス",
    text: "通院同行・買い物代行・生活のちょっとしたお手伝いなど、日常のサポートに対応します。",
  },
  {
    image: "restoration",
    icon: "tools",
    title: "原状回復・内装工事",
    text: "クロス・床の張替え、室内の補修・リフォームなど、居室の原状回復に対応します。",
  },
  {
    image: "maintenance",
    icon: "wrench",
    title: "施設管理・修繕",
    text: "水回りのトラブル、設備の修繕、塗装・外装工事など、施設の維持管理をサポートします。",
  },
];

export default function CanDo() {
  return (
    <section className={styles.section} aria-labelledby="atlas-services">
      <header className={`${styles.heading} ${styles.facility}`}>
        <div className={styles.wordmark}>
          福祉総合サービス<strong>ATLAS</strong>アトラス
        </div>
        <div>
          <p className={styles.eyebrow}>OUR SERVICES</p>
          <h2 id="atlas-services">サービス内容</h2>
          <p className={styles.lead}>施設のあらゆるご依頼に、窓口ひとつで。</p>
          <p>入退去対応から日常の施設管理まで、幅広いサービスで施設運営をサポートします。</p>
        </div>
      </header>
      <div className={styles.grid}>
        {services.map(({ image, icon, title, text }) => (
          <article className={styles.serviceCard} key={image}>
            <img src={`/img-hojin/atlas-${image}.webp`} alt="" width={800} height={400} loading="lazy" />
            <div className={styles.serviceBody}>
              <h3><span className={styles.icon}><Icon name={icon} size={29} /></span>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.notice}>
        <Icon name="handshake" size={36} />
        上記以外のご依頼についても、まずはお気軽にご相談ください。
      </p>
    </section>
  );
}
