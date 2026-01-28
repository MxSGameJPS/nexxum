"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Hero.module.css";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.badge}>Web Solutions for Business</span>
          <h1 className={styles.title}>
            Seja bem-vindo a <br />
            <span className={styles.highlight}>Nexxum</span>
          </h1>
          <p className={styles.description}>
            No mundo atual, onde cada clique pode transformar um negócio em uma{" "}
            <strong>viral sensation</strong>, contar com uma agência de
            marketing digital e web solutions é essencial para quem deseja
            crescer de forma estratégica.
          </p>
          <div className={styles.actions}>
            <button className={styles.primaryBtn}>
              Nossas Soluções <ArrowRight size={20} />
            </button>
            <button className={styles.secondaryBtn}>Fale Conosco</button>
          </div>
        </motion.div>

        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.imageContainer}>
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"
              alt="Digital Analytics and Marketing Strategy"
              width={600}
              height={450}
              className={styles.heroImage}
              priority
            />
            {/* Overlay Cards */}
            <div className={styles.floatingCard1}>
              <span>+300%</span>
              <small>Tráfego Orgânico</small>
            </div>
            <div className={styles.floatingCard2}>
              <span>SEO</span>
              <small>Estratégico</small>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
