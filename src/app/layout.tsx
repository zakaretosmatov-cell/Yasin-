import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yasin | Роскошный Ресторан с Тремя Звездами Мишлен | Париж",
  description: "Погрузитесь в атмосферу высокой кухни в ресторане Yasin. Классическая французская гастрономия в сочетании с современными инновациями под руководством шеф-повара Жан-Пьера Лорана.",
  keywords: "высокая кухня Париж, ресторан Мишлен, роскошный ужин, французский ресторан Париж, изысканный ресторан Yasin, ресторан Yasin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full font-sans flex flex-col bg-luxury-dark text-neutral-300">
        {children}
      </body>
    </html>
  );
}

