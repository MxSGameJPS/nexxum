"use client";
import styles from "./Services.module.css";
import { Users, Search, Globe, Code } from "lucide-react";

const services = [
  {
    icon: <Users size={32} />,
    title: "Branding Design",
    description:
      "Sua presença na internet será notada. Você não será apenas mais um.",
  },
  {
    icon: <Globe size={32} />,
    title: "Web Solutions",
    description:
      "Colocamos você na Internet com autoridade e pronto para fidelizar clientes.",
  },
  {
    icon: <Search size={32} />,
    title: "SEO",
    description:
      "Você será encontrado de forma orgânica evitando os altos custos das soluções pagas.",
  },
  {
    icon: <Code size={32} />,
    title: "Web Design",
    description: "Criamos sites que conquistam, fidelizam e... VENDEM.",
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>O Que Oferecemos</h2>
          <p className={styles.subtitle}>
            Soluções completas para escalar seu negócio digital
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.description}</p>
              <a href="#" className={styles.learnMore}>
                Saiba mais &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
