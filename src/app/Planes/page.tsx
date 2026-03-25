import Link from 'next/link';
import styles from './page.module.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Planes — FORJA GYM',
};

const plans = [
  {
    name: 'Básico',
    desc: 'Para quienes empiezan su camino y necesitan un espacio sin distracciones.',
    price: '12.000',
    featured: false,
    features: [
      'Acceso sala de musculación',
      'Horario completo (Lun–Dom)',
      'Vestuarios y duchas',
      '1 evaluación física inicial',
    ],
  },
  {
    name: 'Pro',
    desc: 'El plan más elegido. Todo lo que necesitás para ir en serio.',
    price: '22.000',
    featured: true,
    features: [
      'Todo lo del plan Básico',
      'Clases grupales ilimitadas',
      'Acceso zona funcional y boxing',
      'Seguimiento mensual con coach',
      'App de seguimiento de progreso',
    ],
  },
  {
    name: 'Elite',
    desc: 'Atención personalizada total. Para quienes no quieren compromisos a medias.',
    price: '38.000',
    featured: false,
    features: [
      'Todo lo del plan Pro',
      '8 sesiones de PT por mes',
      'Plan nutricional personalizado',
      'Acceso zona de recuperación',
      'Consulta mensual con nutricionista',
      'Prioridad en reservas',
    ],
  },
];

export default function PlanesPage() {
  return (
    <>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Planes & Precios</p>
        <h1 className={styles.title}>Invertí en vos.</h1>
        <p className={styles.sub}>
          Sin letra chica. Todos los planes incluyen acceso libre en los horarios
          del gym. Cancelás cuando quieras.
        </p>
      </div>

      <div className={styles.plans}>
        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.card} ${plan.featured ? styles.cardFeatured : ''}`}
            >
              {plan.featured && (
                <span className={styles.featuredBadge}>Más elegido</span>
              )}
              <h2 className={styles.planName}>{plan.name}</h2>
              <p className={styles.planDesc}>{plan.desc}</p>
              <div className={styles.price}>
                <span className={styles.currency}>$</span>
                <span className={styles.amount}>{plan.price}</span>
                <span className={styles.period}>/mes</span>
              </div>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <span className={styles.featureCheck}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contacto"
                className={`${styles.btn} ${plan.featured ? styles.btnFeatured : ''}`}
              >
                Empezar ahora
              </Link>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          Precios en ARS · Todos los planes con primera semana de prueba gratuita
        </p>
      </div>
    </>
  );
}