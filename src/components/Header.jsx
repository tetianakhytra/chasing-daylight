"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import Logo from "./Logo";
import { usePathname } from "next/navigation";

export default function Header() {
  // true = mobile menu is open
  const [open, setOpen] = useState(false);

  // current page
  const pathname = usePathname();

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={styles.header}>
 <Link href="/" className={styles.logoLink} onClick={closeMenu}>
  <Logo />
</Link>

      {/* burger button*/}
      <button
        className={styles.burger}
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`${styles.nav} ${open ? styles.open : ""}`}>
        <Link
          href="/"
          onClick={closeMenu}
          className={pathname === "/" ? styles.active : ""}
        >
          Home
        </Link>

        <Link
          href="/for-companies"
          onClick={closeMenu}
          className={pathname === "/for-companies" ? styles.active : ""}
        >
          For companies
        </Link>

        <a
          href="https://easymoveapp.com"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          About Easymove App
        </a>

       <Link
  href="/book-a-demo"
  onClick={closeMenu}
  className={`${styles.cta} ${pathname === "/book-a-demo" ? styles.active : ""}`}
>
  Book a demo
</Link>
      </nav>
    </header>
  );
}