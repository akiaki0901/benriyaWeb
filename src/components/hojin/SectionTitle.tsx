import type { ReactNode } from "react";
import styles from "./hojin.module.css";

export default function SectionTitle({
  children,
  note,
}: {
  children: ReactNode;
  note?: string;
}) {
  return (
    <div className={styles.sectionTitle}>
      <span aria-hidden="true" />
      <div>
        <h2>{children}</h2>
        {note && <p>{note}</p>}
      </div>
      <span aria-hidden="true" />
    </div>
  );
}
