"use client";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2 className={styles.title}>Quem Somos</h2>
          <p className={styles.text}>
            Somos especialistas em{" "}
            <strong>
              SEO, web design, design, desenvolvimento de sites e landing pages
            </strong>
            , além de consultoria estratégica para empresas que querem se
            destacar no ambiente digital. Combinamos criatividade, tecnologia e
            análise de dados para entregar soluções que realmente fazem
            diferença.
          </p>
        </div>

        <div className={styles.features}>
          <h2 className={styles.subtitle}>
            Por que escolher a agência Nexxum?
          </h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <h3>Soluções Web Inteligentes</h3>
              <p>
                Desenvolvemos sites responsivos, rápidos e otimizados para SEO,
                garantindo que sua empresa seja encontrada no Google.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Design e Branding</h3>
              <p>
                Produzimos conteúdo criativo e estratégico que transforma
                seguidores em clientes fiéis.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Consultoria Estratégica</h3>
              <p>
                Ajudamos sua empresa a definir metas claras e alcançar
                resultados mensuráveis.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.differential}>
          <p>
            Nosso diferencial está em unir{" "}
            <strong>estratégia e inovação</strong>. Não acreditamos em fórmulas
            prontas: cada cliente recebe um plano personalizado, pensado para
            suas necessidades e objetivos.
          </p>
        </div>
      </div>
    </section>
  );
}
