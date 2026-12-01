import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>Chasing Daylight</Link>
      <nav className={styles.nav}>
        <Link href="/for-companies">For companies</Link>
        <Link href="/#how-it-works">How it works</Link>
        <Link href="/book-a-demo">Book a demo</Link>
      </nav>
    </header>
  );
}