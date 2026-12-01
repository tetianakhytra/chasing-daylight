import Link from 'next/link';
import styles from './Button.module.css';

export default function Button({ href, children, variant = 'primary' }) {
  return (
    <Link href={href} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </Link>
  );
}