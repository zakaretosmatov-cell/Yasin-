"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Award, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920",
    subtitle: "Добро пожаловать в Yasin",
    title: "Кулинарное искусство",
    title2: "Встречает страсть",
    tagline: "Испытайте изысканный ужин с тремя звездами Мишлен в самом сердце Парижа",
  },
  {
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920",
    subtitle: "Симфония вкусов",
    title: "Создано мастерами,",
    title2: "Подано королям",
    tagline: "Каждое блюдо рассказывает историю традиций, инноваций и ювелирной точности",
  },
  {
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1920",
    subtitle: "Неповторимый вечер",
    title: "Винный погреб,",
    title2: "Панорамный вид",
    tagline: "Более 500 сортов редких винтажных вин в сочетании с сезонными шедеврами",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Background Slideshow with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 0.6, scale: 1.02 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[current].image})`,
            }}
          />
        </AnimatePresence>
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-transparent to-black/80" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center flex flex-col items-center pt-20">
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-gold-light text-[10px] tracking-[0.3em] uppercase mb-6"
        >
          <Award size={12} className="text-gold" />
          <span>Три звезды Мишлен 2026</span>
          <Sparkles size={12} className="text-gold" />
        </motion.div>

        {/* Cinematic Title & Texts */}
        <div className="overflow-hidden mb-2">
          <motion.p
            key={`sub-${current}`}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-xs md:text-sm tracking-[0.4em] text-gold uppercase"
          >
            {slides[current].subtitle}
          </motion.p>
        </div>

        <div className="overflow-hidden mb-2 py-1">
          <motion.h1
            key={`title-${current}`}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider text-white font-bold leading-tight uppercase"
          >
            {slides[current].title}
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-6 py-1">
          <motion.h1
            key={`title2-${current}`}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wider text-gold font-light leading-tight uppercase"
          >
            {slides[current].title2}
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-12 max-w-2xl">
          <motion.p
            key={`tag-${current}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-sm md:text-base tracking-[0.05em] text-white leading-relaxed"
          >
            {slides[current].tagline}
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          {/* Reserve Table Button */}
          <a
            href="#reservation"
            className="relative px-8 py-4 overflow-hidden group bg-gradient-to-r from-gold-dark to-gold font-sans text-xs uppercase tracking-[0.25em] text-black font-bold transition-all duration-300 rounded shadow-lg shadow-gold/20 hover:shadow-gold/30 hover:scale-105"
          >
            Бронь стола
          </a>

          {/* Explore Menu Button */}
          <a
            href="#menu"
            className="relative px-8 py-4 overflow-hidden group border border-white/30 bg-transparent font-sans text-xs uppercase tracking-[0.25em] text-white font-semibold transition-all duration-300 rounded hover:border-gold hover:text-gold hover:scale-105"
          >
            Меню
          </a>
        </motion.div>
      </div>

      {/* Floating Glassmorphism Chef Badge */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-16 right-12 hidden xl:flex items-center gap-4 p-4 rounded-lg glass-card-dark border border-gold/20"
      >
        <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/40">
          <img
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150"
            alt="Chef Jean-Pierre"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-left">
          <h4 className="font-serif text-sm text-white uppercase tracking-wider font-semibold">
            Жан-Пьер Лоран
          </h4>
          <p className="font-sans text-[10px] text-gold tracking-widest uppercase">
            Шеф-повар / Гастроном
          </p>
        </div>
      </motion.div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 flex flex-col items-center text-white/50 text-[10px] uppercase tracking-[0.3em] select-none"
      >
        <span className="mb-2">Листайте вниз</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
