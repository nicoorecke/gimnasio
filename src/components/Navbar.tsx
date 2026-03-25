'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/Nosotros', label: 'Nosotros' },
  { href: '/Planes', label: 'Planes' },
  { href: '/Contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          FOR<span>JA</span>
        </Link>

        <div className={styles.navLinks}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${pathname === l.href ? styles.active : ''} ${l.href === '/Contacto' ? styles.navCta : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`${styles.mobileMenu} ${open ? styles.open : ''}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}