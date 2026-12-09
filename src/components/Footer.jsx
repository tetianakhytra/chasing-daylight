import Image from "next/image";
import styles from "./Footer.module.css";
import Logo from "./Logo"

export default function Footer() {
  return (
    <footer className={styles.footer}>
     <Logo />

      <Image src="/images/easymove-logo.svg" alt="Easymove" width={240} height={48} className={styles.logo} />

      <p className={styles.contact}>
        Student project by<br />
        Tetiana Khytra, EK<br />
        tekh001@stud.ek.dk
      </p>
    </footer>
  );
}