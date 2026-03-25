'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ContactoPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className={styles.wrapper}>
      {/* ── LEFT INFO ── */}
      <div className={styles.left}>
        <p className={styles.eyebrow}>Contacto</p>
        <h1 className={styles.title}>Hablemos.</h1>
        <p className={styles.sub}>
          Empezá tu primera semana gratis o contactanos con cualquier pregunta.
          Respondemos en menos de 24 horas.
        </p>
        <ul className={styles.infoList}>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}>📍</span>
            <div>
              <h4>Dirección</h4>
              <p>Av. Corrientes 1234, CABA</p>
            </div>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}>📞</span>
            <div>
              <h4>Teléfono</h4>
              <p>+54 11 4567-8900</p>
            </div>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}>✉️</span>
            <div>
              <h4>Email</h4>
              <p>hola@forjagym.com.ar</p>
            </div>
          </li>
          <li className={styles.infoItem}>
            <span className={styles.infoIcon}>🕐</span>
            <div>
              <h4>Horarios</h4>
              <p>Lun–Vie: 6:00–23:00<br />Sáb: 8:00–20:00 · Dom: 9:00–14:00</p>
            </div>
          </li>
        </ul>
      </div>

      {/* ── FORM ── */}
      <div>
        {sent ? (
          <div className={styles.successMsg}>
            <strong>¡Listo! 🔥</strong>
            Te contactamos en las próximas horas para coordinar tu semana de prueba
            gratuita. Mientras tanto, podés seguirnos en Instagram @forjagym.
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label htmlFor="nombre">Nombre</label>
                <input id="nombre" type="text" placeholder="Tu nombre" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="apellido">Apellido</label>
                <input id="apellido" type="text" placeholder="Tu apellido" required />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="tu@email.com" required />
            </div>

            <div className={styles.field}>
              <label htmlFor="tel">Teléfono (opcional)</label>
              <input id="tel" type="tel" placeholder="+54 11 xxxx-xxxx" />
            </div>

            <div className={styles.field}>
              <label htmlFor="interes">¿Qué te interesa?</label>
              <select id="interes" required>
                <option value="">Seleccioná una opción</option>
                <option value="semana">Semana de prueba gratuita</option>
                <option value="plan-basico">Plan Básico</option>
                <option value="plan-pro">Plan Pro</option>
                <option value="plan-elite">Plan Elite</option>
                <option value="otro">Otra consulta</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="mensaje">Mensaje (opcional)</label>
              <textarea
                id="mensaje"
                placeholder="Contanos algo más sobre tus objetivos..."
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Enviar consulta →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}