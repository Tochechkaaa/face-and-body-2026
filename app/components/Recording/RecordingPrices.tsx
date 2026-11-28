"use client";

import { useRecordingPrices } from "../../lib/recordingPrices";
import styles from "./Recording.module.scss";

// Ціни й вікно Black Friday — у lib/recordingPrices.ts (спільні з карткою в Tickets).
export function RecordingPrices() {
  const prices = useRecordingPrices();

  return (
    <p className={styles.prices} style={{ opacity: prices.ready ? 1 : 0, transition: "opacity 0.2s" }}>
      <span className={styles.priceNew}>{prices.now}</span>
      <s className={styles.priceOld}>{prices.old}</s>
      <span className={styles.badge}>−{prices.discount}%</span>
    </p>
  );
}
