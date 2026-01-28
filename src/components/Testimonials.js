"use client";
import { useState } from "react";
import styles from "./Testimonials.module.css";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    text: "Graças a Nexxum nosso faturamento cresceu muito. Este ano prevemos R$ 20.000.000. O céu é o limite.",
    author: "Neumoel Stina Junior",
    role: "CEO",
    initials: "NS",
  },
  {
    id: 2,
    text: "Depois da Nexxum, minhas vendas cresceram. Meu atelier é outro.",
    author: "Jonice Martini",
    role: "CEO",
    initials: "JM",
  },
  {
    id: 3,
    text: "Meu escritório cresceu imensamente. Em um ano, precisamos contratar nossos sócios. Superou as nossas espectativas.",
    author: "Jessica Mangfeste",
    role: "Advogada",
    initials: "JM",
  },
  {
    id: 4,
    text: "Começamos como uma imobiliária que pretendia vender casas na Flórida. Hoje estamos nos colocando no mercado de forma sólida.",
    author: "Paulo Stina",
    role: "CEO - EvenH",
    initials: "PS",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.title}>Depoimentos de parceiros felizes</h2>

        <div className={styles.slider}>
          <button className={styles.navButton} onClick={prev}>
            <ChevronLeft size={32} />
          </button>

          <div className={styles.contentWrapper}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className={styles.card}
              >
                <p className={styles.quote}>
                  &quot;{testimonials[currentIndex].text}&quot;
                </p>

                <div className={styles.authorInfo}>
                  <div className={styles.avatar}>
                    {testimonials[currentIndex].initials}
                  </div>
                  <div className={styles.details}>
                    <strong className={styles.name}>
                      {testimonials[currentIndex].author}
                    </strong>
                    <span className={styles.role}>
                      {testimonials[currentIndex].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className={styles.navButton} onClick={next}>
            <ChevronRight size={32} />
          </button>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ""}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
