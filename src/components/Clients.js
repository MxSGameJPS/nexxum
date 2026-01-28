"use client";
import Image from "next/image";
import styles from "./Clients.module.css";

const clients = [
  { name: "Client 1", src: "/empresas/image.png" },
  { name: "Client 2", src: "/empresas/image copy.png" },
  { name: "Client 3", src: "/empresas/image copy 2.png" },
  { name: "Client 4", src: "/empresas/image copy 3.png" },
  { name: "Client 5", src: "/empresas/image copy 4.png" },
];

export default function Clients() {
  return (
    <section className={styles.clients}>
      <div className={styles.container}>
        <h2 className={styles.title}>Empresas que confiam na Nexxum</h2>
        <div className={styles.grid}>
          {clients.map((client, index) => (
            <div key={index} className={styles.logoWrapper}>
              <Image
                src={client.src}
                alt={client.name}
                width={150}
                height={80}
                className={styles.logo}
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
