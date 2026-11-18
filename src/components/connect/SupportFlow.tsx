import Icon from "./Icon";
import { flows } from "./data";
import styles from "./connect.module.css";
import { SectionTitle } from "./SupportServices";

export default function SupportFlow() {
  return (
    <section className={styles.panelSection}>
      <SectionTitle>サポートの流れ</SectionTitle>

      <ol className={styles.flowChart}>
        {flows.map((flow, index) => (
          <li className={styles.flowStep} key={flow.title}>
            <span className={styles.flowNumber}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <Icon name={flow.icon} size={31} />
            <p>{flow.title}</p>
          </li>
        ))}
      </ol>

      <p className={styles.flowNote}>
        ※介護保険の申請・サポートと自宅への訪問/状況確認は前後する可能性があります
      </p>
    </section>
  );
}
