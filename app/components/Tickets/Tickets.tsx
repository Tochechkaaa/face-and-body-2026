"use client";

import { useInView } from "../../lib/useInView";
import { RECORDING_LINK } from "../../lib/recordingOffer";
import { useRecordingPrices } from "../../lib/recordingPrices";
import { Button } from "../Button/Button";
import styles from "./Tickets.module.scss";

// Конгрес відбувся — замість квитків продаємо запис (Woo-товар на estyderm, доступ на 1 рік).
const FEATURES = [
  "Записи всіх доповідей наукової програми за два дні конгресу",
  "Доступ до записів протягом 1 року",
  "Перегляд у зручний час з будь-якого пристрою",
];

export function Tickets() {
  const [ref, inView] = useInView<HTMLUListElement>({ threshold: 0.2 });
  const prices = useRecordingPrices();

  return (
    <section className={styles.tickets} id="tickets">
      <div className={styles.inner}>
        <h2 className={styles.title}>Придбати запис</h2>
        <p className={styles.subtitle}>Наукова програма FACE&amp;BODY 2026 у записі</p>

        <ul className={`${styles.list} ${styles.listSingle} ${inView ? "is-revealed" : ""}`} ref={ref}>
          <li className={styles.item} data-reveal="">
            <div className={`${styles.ticket} ${styles.online}`}>
              <div className={styles.card}>
                <div className={styles.head}>
                  <h3 className={styles.name}>Запис конгресу</h3>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={styles.icon} src="/images/tickets/online.svg" alt="" width={31} height={31} />
                </div>

                <div className={styles.offer} style={{ opacity: prices.ready ? 1 : 0, transition: "opacity 0.2s" }}>
                  {prices.discount > 0 && (
                    <>
                      <s className={styles.priceOld}>{prices.old}</s>
                      <p className={styles.discountLabel}>
                        {prices.promo ? `Black Friday −${prices.discount}%` : `Зі знижкою −${prices.discount}%`}
                      </p>
                    </>
                  )}
                  <p className={styles.price}>{prices.now}</p>
                </div>

                <ul className={styles.features}>
                  {FEATURES.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <Button href={RECORDING_LINK} variant="dark" block className={styles.buy}>
                  Придбати запис
                </Button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
