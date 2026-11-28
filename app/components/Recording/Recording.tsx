import { RECORDING_LINK } from "../../lib/recordingOffer";
import { Button } from "../Button/Button";
import styles from "./Recording.module.scss";
import { RecordingPrices } from "./RecordingPrices";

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

          <RecordingPrices />
        </div>
      </div>
    </section>
  );
}
