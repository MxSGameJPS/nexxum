"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/image.png"
            alt="Nexxum"
            width={280}
            height={100}
            className={styles.logoImage}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <Link href="#services" className={styles.link}>
            Serviços
          </Link>
          <Link href="#about" className={styles.link}>
            Sobre Nós
          </Link>
          <Link href="#contact" className={styles.button}>
            Contato
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className={styles.mobileToggle} onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Overlay */}
        {isMenuOpen && (
          <div className={styles.mobileMenu}>
            <nav className={styles.mobileNav}>
              <Link
                href="#services"
                className={styles.mobileLink}
                onClick={toggleMenu}
              >
                Serviços
              </Link>
              <Link
                href="#about"
                className={styles.mobileLink}
                onClick={toggleMenu}
              >
                Sobre Nós
              </Link>

              <Link
                href="#contact"
                className={styles.mobileButton}
                onClick={toggleMenu}
              >
                Contato
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
