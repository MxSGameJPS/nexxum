"use client";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.info}>
            <h2 className={styles.title}>Pronto para começar?</h2>
            <p className={styles.text}>
              Entre em contato hoje mesmo para encontrar os melhores talentos
              para sua empresa ou explorar novas oportunidades de carreira.
            </p>
            <div className={styles.contactDetails}>
              <div className={styles.detailItem}>
                <strong>WhatsApp</strong>
                <span>(14) 98110-2462</span>
                <span>(31) 98835-6677</span>
              </div>
            </div>
          </div>

          <form className={styles.form}>
            <h3 className={styles.formTitle}>Envie uma mensagem</h3>
            <div className={styles.formGroup}>
              <label htmlFor="name">Nome</label>
              <input type="text" id="name" placeholder="Seu nome" />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="seu@email.com" />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Como podemos ajudar?"
              ></textarea>
            </div>
            <button type="submit" className={styles.submitBtn}>
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
