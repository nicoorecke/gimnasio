import Link from 'next/link';
import styles from './page.module.css';

const features = [
  {
    icon: '⚡',
    title: 'Entrenamiento de Alto Rendimiento',
    desc: 'Metodología respaldada por ciencia del deporte. Programas diseñados para maximizar resultados reales.',
  },
  {
    icon: '🎯',
    title: 'Coaches Certificados',
    desc: 'Más de 15 entrenadores con certificaciones internacionales. Tu progreso es nuestra responsabilidad.',
  },
  {
    icon: '🏗️',
    title: 'Equipamiento Premium',
    desc: 'Más de 800m² con máquinas de última generación, zona funcional y área de recuperación.',
  },
];

const disciplines = [
  { name: 'Musculación', desc: 'Fuerza, hipertrofia y composición corporal', num: '01' },
  { name: 'Functional Training', desc: 'Movimientos que se traducen a la vida real', num: '02' },
  { name: 'Boxing', desc: 'Técnica, potencia y acondicionamiento total', num: '03' },
  { name: 'Yoga & Movilidad', desc: 'Recuperación activa, flexibilidad y mente clara', num: '04' },
];

const testimonials = [
  {
    text: 'Probé mil gimnasios. Este es diferente. Los coaches te conocen por el nombre y te exigen en el buen sentido.',
    name: 'Martina G.',
    role: 'Miembro hace 2 años',
    initial: 'M',
  },
  {
    text: 'En 6 meses bajé 18kg y gané una confianza que nunca tuve. El ambiente acá te impulsa a no fallar.',
    name: 'Rodrigo P.',
    role: 'Miembro hace 8 meses',
    initial: 'R',
  },
  {
    text: 'Venía de una lesión de rodilla. El equipo armó un plan personalizado desde cero. Hoy corro maratones.',
    name: 'Lucía F.',
    role: 'Miembro hace 3 años',
    initial: 'L',
  },
];

const marqueeItems = [
  'Musculación', '·', 'Boxing', '·', 'Functional', '·', 'Yoga', '·',
  'Spinning', '·', 'Pilates', '·', 'Crossfit', '·', 'Nutrición', '·',
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroBgNoise} />
        <div className={styles.heroAccent} />

        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Buenos Aires · Desde 2018</p>
          <h1 className={styles.heroTitle}>
            Tu cuerpo
            <em>es tu obra.</em>
          </h1>
          <p className={styles.heroSub}>
            No vendemos sueños. Vendemos trabajo, metodología y resultados
            comprobables. El resto depende de vos.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/planes" className={styles.btnPrimary}>
              Ver Planes
            </Link>
            <Link href="/nosotros" className={styles.btnSecondary}>
              Conocé el Gym
            </Link>
          </div>
        </div>

        <div className={styles.heroStats}>
          <div className={styles.stat}>
            <div className={styles.num}>800<span>m²</span></div>
            <div className={styles.label}>de instalaciones</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.num}>15<span>+</span></div>
            <div className={styles.label}>coaches certificados</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.num}>6K<span>+</span></div>
            <div className={styles.label}>miembros activos</div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className={styles.marqueeSection} aria-hidden>
        <div className={styles.marqueeTrack}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={item === '·' ? styles.dot : undefined}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className={styles.features}>
        <p className={styles.sectionLabel}>Por qué FORJA</p>
        <h2 className={styles.sectionTitle}>No todos los gimnasios son iguales</h2>
        <div className={styles.featuresGrid}>
          {features.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DISCIPLINES ── */}
      <section className={styles.disciplines}>
        <p className={styles.sectionLabel}>Disciplinas</p>
        <h2 className={styles.sectionTitle}>Entrenás lo que quieras, al nivel que quieras</h2>
        <div className={styles.disciplinesGrid}>
          {disciplines.map((d) => (
            <div key={d.name} className={styles.disciplineCard} data-num={d.num}>
              <div className={styles.disciplineInfo}>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
              </div>
              <span className={styles.disciplineArrow}>↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonials}>
        <div className={styles.testimonialsInner}>
          <p className={styles.sectionLabel}>Testimonios</p>
          <h2 className={styles.sectionTitle}>La comunidad habla</h2>
          <div className={styles.testimonialsGrid}>
            {testimonials.map((t) => (
              <div key={t.name} className={styles.testimonialCard}>
                <p className={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.avatar}>{t.initial}</div>
                  <div className={styles.authorInfo}>
                    <div className={styles.name}>{t.name}</div>
                    <div className={styles.role}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaBg} />
        <h2>Empezá hoy.</h2>
        <p>La primera semana es gratis. Sin excusas.</p>
        <Link href="/contacto" className={styles.btnPrimary}>
          Quiero mi semana gratis
        </Link>
      </section>
    </>
  );
}