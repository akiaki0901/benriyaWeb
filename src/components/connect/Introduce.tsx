import Icon from "./Icon";
import styles from "./connect.module.css";
import { SectionTitle } from "./SupportServices";

export default function Introduce() {
  return (
    <section className={styles.panelSection}>
      <SectionTitle>ケアマネジャー紹介</SectionTitle>

      <div className={styles.profilePanel}>
        <div className={styles.profileSummary}>
          <div className={styles.profileVisual} aria-hidden="true">
            <Icon name="profile" size={76} />
          </div>

          <div className={styles.profileDetails}>
            <p>
              <span>名前</span>
              <strong>吉岡紀彦</strong>
            </p>

            <div className={styles.qualificationRow}>
              <span>保有資格</span>
              <ul>
                <li>介護支援専門員</li>
                <li>主任ケアマネ</li>
                <li>介護福祉士</li>
              </ul>
            </div>

            <p>
              <span>経験年数</span>
              <strong>23年</strong>
            </p>
          </div>
        </div>

        <div className={styles.messageBox}>
          <h2>皆様へのメッセージ</h2>
          <p>
            ご利用者様一人ひとりの「こうなりたい」「こんな暮らしをしたい」という想いに耳を傾け、
            気軽に相談できる、柔軟で頼れるケアマネジャーを目指しています。
            私が大切にしているのは、ご利用者様が抱える不安や困りごとに寄り添い、
            その方らしい暮らしを実現できるよう一緒に考え支えていくことです。
            「あなたがケアマネジャーでよかった」
            そう思っていただけるような信頼関係を築き、どんなときも共に考え、困難を
            乗り越えていける存在でありたいと思っています。
          </p>
        </div>
      </div>
    </section>
  );
}
