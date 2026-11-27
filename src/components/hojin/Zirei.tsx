import type { ComponentProps } from "react";
import Icon from "./Icon";
import styles from "./atlas-sections.module.css";

type IconName = ComponentProps<typeof Icon>["name"];

const cases: {
  image: string;
  icon: IconName;
  audience: string;
  title: string;
  needs: string[];
  response: string;
}[] = [
  {
    image: "manager",
    icon: "building",
    audience: "施設長・管理者の方",
    title: "施設運営の業務負担を減らしたい",
    needs: [
      "退去後の居室をまとめて原状回復したい",
      "施設内の修繕や設備対応を一括で相談したい",
      "複数の業者への依頼や日程調整が大変",
    ],
    response: "窓口ひとつでまとめて対応します。",
  },
  {
    image: "care",
    icon: "document",
    audience: "ケアマネの方",
    title: "利用者様の生活支援をスムーズに進めたい",
    needs: [
      "施設入居に伴う引っ越しや家財整理を任せたい",
      "介護保険では対応できない依頼を相談したい",
      "利用者様の住環境を整えるため、清掃や軽作業を依頼したい",
    ],
    response: "利用者様に寄り添った対応でサポートします。",
  },
  {
    image: "community",
    icon: "people",
    audience: "民生委員・自治体・士業の方",
    title: "地域の支援や手続きに伴う対応を任せたい",
    needs: [
      "高齢者の住まいの整理や家財処分を支援したい",
      "身寄りのない方の住環境整備を進めたい",
      "各種手続きに伴う住宅の片付けや原状回復を依頼したい",
    ],
    response: "地域の福祉支援を現場の目線でお手伝いします。",
  },
];

export default function Zirei() {
  return (
    <section className={styles.section} aria-labelledby="atlas-cases">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>USE CASE</p>
        <h2 id="atlas-cases">こんな場面でアトラスをご活用ください</h2>
        <p>施設運営や地域の支援の中で発生する、さまざまなご依頼に対応しています。</p>
      </header>
      <div className={styles.grid}>
        {cases.map(({ image, icon, audience, title, needs, response }) => (
          <article className={styles.caseCard} key={image}>
            <div className={styles.casePhoto}>
              <img src={`/img-hojin/atlas-${image}.webp`} alt="" width={800} height={400} loading="lazy" />
              <div className={styles.audience}>
                <Icon name={icon} size={23} />
                {audience}
              </div>
            </div>
            <div className={styles.caseBody}>
              <h3>{title}</h3>
              <ul>{needs.map((need) => <li key={need}>{need}</li>)}</ul>
              <span className={styles.down} aria-hidden="true" />
              <p className={styles.response}>アトラスが、<br />{response}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
