import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Nexxum | Especialistas em Recrutamento Digital",
  description:
    "Conectando os melhores talentos a oportunidades globais. Staffing e headhunting especializados.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
