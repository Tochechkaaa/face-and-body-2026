import Image from "next/image";
import styles from "./Partners.module.scss";
import { PARTNER_GROUPS } from "./data";

export function Partners() {
  return (
    <section className={styles.partners} id="partners" aria-labelledby="partners-title">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 className={styles.title} id="partners-title">Наші партнери</h2>
          <p className={styles.text}>
            FACE&amp;BODY 2026 об’єднує професійні бренди, які розвивають індустрію естетичної медицини.
          </p>
        </div>

        <div className={styles.groups}>
          {PARTNER_GROUPS.map((group) => (
            <section key={group.id} className={styles.group} aria-labelledby={`partners-${group.id}`}>
              <h3 className={styles.groupTitle} id={`partners-${group.id}`}>{group.title}</h3>
              <ul className={styles.list}>
                {group.partners.map((partner) => (
                  <li key={partner.id} className={styles.item}>
                    <Image className={partner.monochrome ? styles.logoMonochrome : undefined} src={partner.logo} alt={partner.name} width={partner.width} height={partner.height} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
