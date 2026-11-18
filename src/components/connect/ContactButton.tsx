import Link from "next/link";
import Icon from "./Icon";
import styles from "./connect.module.css";

export default function ContactButton() {
  return (
    <div className={styles.contactArea}>
      <Link className={styles.contactButton} href="/reservation">
        <Icon name="mail" size={21} />
        お問い合わせ・ご相談はこちら
        <span aria-hidden="true">›</span>
      </Link>
    </div>
  );
}
