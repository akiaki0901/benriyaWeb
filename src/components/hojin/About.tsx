import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import styles from "./hojin.module.css";

export default function About() {
  return (
    <section className={`${styles.section} ${styles.aboutSection}`}>
      <SectionTitle>私たちは「住まいと暮らしの工務店」です</SectionTitle>

      <div className={styles.aboutPanel}>
        <div className={styles.aboutCopy}>
          <p>
            工務店が家づくりをまとめるように、
            <br />
            プロジェクトホープは住まいと暮らしに関する
            <br />
            お困りごとをまとめてサポートします。
          </p>
          <p>
            自社でできることは自社で。
            <br />
            専門的な工事や特殊な作業は、信頼できる
            <br />
            地域の専門家と力を合わせて対応します。
          </p>
          <p>
            どこに頼めばいいかわからないお困りごとも、
            <br />
            まずは私たちにご相談ください。
          </p>
        </div>

        <div className={styles.supportDiagram}>
          <div className={`${styles.diagramNode} ${styles.selfNode}`}>
            <Icon name="tools" size={38} />
            <strong>自社で対応できること</strong>
            <small>迅速・柔軟に対応</small>
          </div>

          <div className={styles.diagramCenter}>
            <Icon name="home" size={55} />
            <strong>プロジェクトホープ</strong>
            <small>（住まいと暮らしの工務店）</small>
          </div>

          <div className={`${styles.diagramNode} ${styles.expertNode}`}>
            <Icon name="people" size={38} />
            <strong>専門的な工事・作業</strong>
            <small>信頼できる専門家と連携</small>
          </div>

          <div className={`${styles.diagramNode} ${styles.customerNode}`}>
            <Icon name="heart" size={38} />
            <strong>お客様・施設・ご家族</strong>
            <small>安心・快適な暮らしへ</small>
          </div>
        </div>
      </div>
    </section>
  );
}
