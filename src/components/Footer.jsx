import Image from "next/image";
import styles from "./Footer.module.css";
import Logo from "./Logo";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Link href="/" className={styles.homeLink}>
        <Logo />
      </Link>

      <a
        href="https:www.easymoveapp.com/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.partnerLink}
      >
        <Image
          src="/images/easymove-logo.svg"
          alt="Easymove"
          width={240}
          height={48}
          className={styles.logo}
        />
      </a>

      <p className={styles.contact}>
        Student project by<br />
        Tetiana Khytra, EK<br />
        <a href="mailto:tekh001@stud.ek.dk">tekh001@stud.ek.dk</a>
      </p>
    </footer>
  );
}