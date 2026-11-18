import SectionTitle from "./SectionTitle";
import { prices } from "./data";
import styles from "./hojin.module.css";

export default function PriceRange() {
  return (
    <section className={`${styles.section} ${styles.priceSection}`}>
      <SectionTitle>価格帯</SectionTitle>

      <div className={styles.priceGrid}>
        {prices.map((group) => (
          <article className={styles.priceCard} key={group.title}>
            <h3>{group.title}</h3>
            <div className={styles.priceRows}>
              {group.prices.map((item) => (
                <div className={styles.priceRow} key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.price}</span>
                  </div>
                  {item.img && <img src={item.img} alt="" />}
                </div>
              ))}
            </div>
            {group.sub && <p>{group.sub}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
