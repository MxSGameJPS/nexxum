"use client";
import Image from "next/image";
import styles from "./Footer.module.css";
import { Linkedin, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Brand Section */}
        <div className={styles.brandContainer}>
          <div className={styles.logoWrapper}>
            <Image
              src="/image.png"
              alt="Nexxum"
              width={200}
              height={180}
              className={styles.logoImage}
            />
            <span className={styles.tagline}>web solutions for business</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className={styles.socials}>
          <a href="#" className={`${styles.socialLink} ${styles.linkedin}`}>
            <Linkedin size={24} color="white" fill="white" />
          </a>
          <a href="#" className={`${styles.socialLink} ${styles.instagram}`}>
            <Instagram size={24} color="white" />
          </a>
          <a href="#" className={`${styles.socialLink} ${styles.youtube}`}>
            <Youtube size={24} color="white" fill="white" />
          </a>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5514981102462"
        target="_blank"
        className={styles.whatsappFloat}
        aria-label="Fale no WhatsApp"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382C17.112 14.382 14.655 13.342 14.385 13.072C14.115 12.802 13.845 12.913 13.755 13.072C13.575 13.342 13.125 14.247 12.984 14.382C12.864 14.493 12.723 14.514 12.633 14.514C12.558 14.514 12.483 14.505 12.414 14.475C11.64 14.187 9.873 13.536 8.529 11.916C8.286 11.625 8.514 11.454 8.655 11.232C8.751 11.082 8.868 10.923 8.982 10.767C9.141 10.551 9.213 10.455 9.324 10.233C9.432 10.011 9.378 9.873 9.324 9.777C9.252 9.642 8.718 8.169 8.529 7.641C8.361 7.152 8.181 7.233 8.049 7.233C7.905 7.233 7.749 7.233 7.59 7.233C7.146 7.233 6.642 7.521 6.642 8.355C6.642 8.442 6.642 8.529 6.666 8.616C6.735 9.309 7.026 10.7 8.322 12.42C8.427 12.564 10.161 14.931 13.689 16.035C14.562 16.311 15.345 16.425 16.149 16.089C16.512 15.936 17.502 15.357 17.754 14.658C17.844 14.406 17.88 14.154 17.862 13.911C17.817 13.572 17.652 14.382 17.472 14.382ZM19.266 4.704C17.34 2.766 14.781 1.698 12.06 1.698C6.126 1.698 1.296 6.528 1.296 12.462C1.296 14.358 1.788 16.215 2.721 17.835L1.203 23.376L6.873 21.888C8.43 22.737 10.197 23.187 12.054 23.187H12.06C17.994 23.187 22.824 18.357 22.824 12.423C22.821 9.558 21.711 6.87 19.896 5.043L19.266 4.704Z" />
        </svg>
      </a>
    </footer>
  );
}
