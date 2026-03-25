import styles from './page.module.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nosotros — FORJA GYM',
};

const values = [
  {
    num: '01',
    title: 'Exigencia',
    desc: 'No estamos acá para darte palmaditas. Estamos para ayudarte a llegar donde realmente podés llegar.',
  },
  {
    num: '02',
    title: 'Comunidad',
    desc: 'El mejor ambiente para entrenar no se construye con máquinas, se construye con personas. Las nuestras son extraordinarias.',
  },
  {
    num: '03',
    title: 'Método',
    desc: 'Cada sesión tiene un propósito. Nada es al azar. La progresión inteligente es la única que funciona a largo plazo.',
  },
  {
    num: '04',
    title: 'Honestidad',
    desc: 'Sin atajos, sin productos milagrosos. Solo trabajo consistente, descanso y alimentación consciente.',
  },
];

const team = [
  { name: 'Lucas Ferrara', role: 'Head Coach · Fuerza', initial: 'LF' },
  { name: 'Ana Martínez', role: 'Nutricionista Deportiva', initial: 'AM' },
  { name: 'Diego Romero', role: 'Coach · Functional', initial: 'DR' },
  { name: 'Valeria Cruz', role: 'Instructora · Yoga', initial: 'VC' },
];

export default function NosotrosPage() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.heroLeft}>
          <p className={styles.eyebrow}>Quiénes somos</p>
          <h1 className={styles.title}>
            Nació de la necesidad de hacer las cosas bien.
          </h1>
        </div>
        <div className={styles.heroRight}>
          <p>
            FORJA abrió en 2018 con 200m² y una idea clara: que en Buenos Aires
            faltaba un lugar que combinara instalaciones serias con atención real.
            No un gimnasio más. Un lugar donde alguien te conozca por el nombre.
          </p>
          <p>
            Hoy somos más de 6.000 miembros activos, 15 coaches certificados y
            800m² que siguen creciendo. Pero el espíritu sigue siendo el mismo:
            el de las 6 de la mañana del primer día.
          </p>
          <p>
            Cada coach que suma al equipo comparte la misma filosofía: el resultado
            de largo plazo siempre gana al éxito de corto plazo. No hay atajos, y
            acá tampoco los ofrecemos.
          </p>
        </div>
      </div>

      <hr className={styles.divider} />

      <section className={styles.values}>
        <p className={styles.sectionLabel}>Nuestros pilares</p>
        <h2 className={styles.sectionTitle}>Lo que nos define</h2>
        <div className={styles.valuesGrid}>
          {values.map((v) => (
            <div key={v.num} className={styles.valueCard}>
              <div className={styles.valueNum}>{v.num}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.team}>
        <div className={styles.teamInner}>
          <p className={styles.sectionLabel}>El equipo</p>
          <h2 className={styles.sectionTitle}>Los que te van a acompañar</h2>
          <div className={styles.teamGrid}>
            {team.map((m) => (
              <div key={m.name} className={styles.memberCard}>
                <div className={styles.memberAvatar}>{m.initial}</div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}