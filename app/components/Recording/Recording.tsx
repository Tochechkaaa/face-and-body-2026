import { RECORDING_LINK, RECORDING_PRICE_NOW, RECORDING_PRICE_OLD } from "../../lib/recordingOffer";
import { Button } from "../Button/Button";
import styles from "./Recording.module.scss";

// Блок після першого екрана (як на лендингу Косметологіки): запис конгресу + ціни.
export function Recording() {
  return (
    <section id="recording" className={styles.recording}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Не вдалося бути з нами офлайн?</h2>

        <p className={styles.subtitle}>
          Придбайте запис конгресу та переглядайте матеріали наукової програми у зручний для вас час.
        </p>

        <p className={styles.text}>
          Ми зберегли цінну інформацію наукової програми для вас. Конгрес уже відбувся офлайн — тепер його
          ключові матеріали доступні у записі.
        </p>

        <div className={styles.buy}>
          <Button href={RECORDING_LINK} variant="dark" className={styles.btn}>
            Придбати запис конгресу
          </Button>

          <p className={styles.prices}>
            <span className={styles.priceNew}>{RECORDING_PRICE_NOW}</span>
            <s className={styles.priceOld}>{RECORDING_PRICE_OLD}</s>
          </p>
        </div>
      </div>
    </section>
  );
}
