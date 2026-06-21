"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Initial theme load
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsLight(true);
      document.body.classList.add("light-theme");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isLight) {
      document.body.classList.remove("light-theme");
      localStorage.setItem("theme", "dark");
      setIsLight(false);
    } else {
      document.body.classList.add("light-theme");
      localStorage.setItem("theme", "light");
      setIsLight(true);
    }
  };

  const navLinks = [
    { name: "Главная", href: "#home" },
    { name: "О нас", href: "#about" },
    { name: "Меню", href: "#menu" },
    { name: "Галерея", href: "#gallery" },
    { name: "Отзывы", href: "#testimonials" },
    { name: "Контакты", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? isLight
              ? "glass-card-light py-3 border-b border-gold/20"
              : "glass-card-dark py-3 border-b border-gold/20"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="font-serif text-xl md:text-2xl tracking-[0.2em] font-bold text-white group-hover:text-gold transition-colors duration-300 uppercase">
              <span className="text-gold">Y</span>asin
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-xs uppercase tracking-[0.2em] text-white/80 hover:text-gold transition-colors duration-300 relative py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions (Theme Toggle & CTA) */}
          <div className="hidden md:flex items-center gap-6">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors duration-300"
              aria-label="Toggle Theme"
            >
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* CTA Book Table */}
            <a
              href="#reservation"
              className="relative px-6 py-2.5 overflow-hidden group border border-gold bg-transparent font-sans text-xs uppercase tracking-[0.25em] text-gold font-semibold transition-all duration-300 hover:text-black rounded"
            >
              <span className="absolute inset-0 w-full h-full bg-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
              <span className="relative z-10">Бронь стола</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-4 lg:hidden">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors duration-300"
              aria-label="Toggle Theme"
            >
              {isLight ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-gold transition-colors duration-300"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 z-40 lg:hidden flex flex-col pt-24 px-6 pb-12 ${
              isLight ? "bg-luxury-light" : "bg-luxury-dark"
            }`}
          >
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-2xl tracking-[0.2em] uppercase transition-colors duration-300 ${
                    isLight ? "text-neutral-800 hover:text-gold-dark" : "text-white/90 hover:text-gold"
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 items-center w-full px-6"
            >
              <a
                href="#reservation"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-4 bg-gradient-to-r from-gold-dark to-gold font-sans text-xs uppercase tracking-[0.25em] text-black font-bold transition-all duration-300 rounded shadow-lg shadow-gold/25"
              >
                Бронь стола
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
