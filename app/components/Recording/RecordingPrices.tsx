"use client";

import { useRecordingPrices } from "../../lib/recordingPrices";
import styles from "./Recording.module.scss";

// Ціни й вікно Black Friday — у lib/recordingPrices.ts (спільні з карткою в Tickets).
export function RecordingPrices() {
  const prices = useRecordingPrices();

  return (
    <p className={styles.prices} style={{ opacity: prices.ready ? 1 : 0, transition: "opacity 0.2s" }}>
      <span className={styles.priceNew}>{prices.now}</span>
      {prices.discount > 0 && <s className={styles.priceOld}>{prices.old}</s>}
      {prices.discount > 0 && <span className={styles.badge}>−{prices.discount}%</span>}
    </p>
  );
}
