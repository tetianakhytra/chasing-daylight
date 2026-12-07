import Link from 'next/link';
import styles from './Button.module.css';

export default function Button({ href, children, variant = 'primary', onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${styles.button} ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}