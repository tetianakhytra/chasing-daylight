import Image from "next/image";
import styles from "./Logo.module.css";

export default function Logo() {
  return (
    <div className={styles.logo}>
      <Image src="/images/daylight-logo.png" alt="" width={80} height={80} className={styles.sun} />
      <span className={styles.name}>Chasing Daylight</span>
    </div>
  );
}