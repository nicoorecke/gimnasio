import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            FOR<span>JA</span>
          </div>
          <p>
            Alto rendimiento, comunidad real. Abrimos en 2018 con una sola idea: que
            cada persona que entre acá salga mejor que cuando llegó.
          </p>
        </div>

        <div className={styles.col}>
          <h4>Navegación</h4>
          <ul>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/nosotros">Nosotros</Link></li>
            <li><Link href="/planes">Planes</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Horarios</h4>
          <ul>
            <li><a>Lun – Vie: 6:00 – 23:00</a></li>
            <li><a>Sábado: 8:00 – 20:00</a></li>
            <li><a>Domingo: 9:00 – 14:00</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2025 FORJA GYM<span className={styles.redDot}>.</span> Todos los derechos reservados.</p>
        <p>Av. Corrientes 1234, Buenos Aires</p>
      </div>
    </footer>
  );
}