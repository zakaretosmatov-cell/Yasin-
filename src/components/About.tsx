"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
}

function StatCounter({ value, suffix = "", label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const incrementTime = 30;
      const steps = duration / incrementTime;
      const stepValue = value / steps;

      const timer = setInterval(() => {
        start += stepValue;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center p-6 text-center">
      <div className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold font-bold mb-2">
        {count}
        {suffix}
      </div>
      <div className="font-sans text-[10px] md:text-xs tracking-[0.25em] text-neutral-400 uppercase">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-luxury-dark">
      {/* Decorative Grid and Blur Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Column 1: Narrative Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-6"
          >
            <span className="font-sans text-xs tracking-[0.4em] text-gold uppercase">
              Наше наследие и философия
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider leading-tight">
              Век французского кулинарного искусства
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="font-sans text-sm md:text-base text-neutral-400 leading-relaxed">
              Основанный в 1898 году на тихих берегах Сены, ресторан Yasin является вершиной парижского изысканного гастрономического искусства. Наша философия строится на глубоком уважении к сезонным ингредиентам, строгой классической технике и смелом духе современных кулинарных инноваций.
            </p>
            <p className="font-sans text-sm md:text-base text-neutral-400 leading-relaxed">
              Под руководством дальновидного шеф-повара Жан-Пьера Лорана каждое блюдо превращается в чувственное путешествие — хореографическую симфонию вкуса, аромата, текстуры и изысканной подачи, призванную пробуждать воспоминания и вдохновлять.
            </p>
            
            {/* Elegant Signature */}
            <div className="mt-6 flex flex-col items-start gap-1">
              <span className="font-serif text-2xl text-gold italic font-light tracking-wide">
                Жан-Пьер Лоран
              </span>
              <span className="font-sans text-[10px] text-neutral-500 uppercase tracking-widest">
                Шеф-повар
              </span>
            </div>
          </motion.div>

          {/* Column 2: Chef Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Background floating gold card */}
            <div className="absolute -top-6 -left-6 -bottom-6 -right-6 border border-gold/15 rounded pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-gold/60 pointer-events-none" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-gold/60 pointer-events-none" />

            {/* Chef Main Image */}
            <div className="aspect-[4/5] rounded overflow-hidden shadow-2xl relative group">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800"
                alt="Шеф-повар за работой"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Overlay quote */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-serif text-white text-base italic leading-relaxed mb-1">
                  &ldquo;Кулинария — это не просто рецепт; это акт любви, искусства и памяти.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-b border-gold/15 py-8"
        >
          <StatCounter value={3} label="Звезды Мишлен" />
          <StatCounter value={28} label="Лет наследия" />
          <StatCounter value={12} suffix="+" label="Фирменных блюд" />
          <StatCounter value={98} suffix="%" label="Уровень признания" />
        </motion.div>
      </div>
    </section>
  );
}
