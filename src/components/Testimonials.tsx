"use client";

import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  photo: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Элеонора Стерлинг",
    role: "Ресторанный критик, London Times",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150",
    quote: "Ресторан Yasin — это чистая кулинарная поэзия. Филе Вагю было нежным, как масло, а обслуживание походило на хореографию великого балета. Абсолютно великолепно.",
    rating: 5,
  },
  {
    id: 2,
    name: "Жан-Луи Дюбуа",
    role: "Коллекционер и Ценитель",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
    quote: "Винное сопровождение Grand Cru было исключительным. Глубина знаний сомелье выдающаяся: он раскрыл ноты, идеально подчеркнувшие карпаччо шеф-повара Жан-Пьера.",
    rating: 5,
  },
  {
    id: 3,
    name: "Ария Такахаси",
    role: "Гастрономический обозреватель, Токио",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150",
    quote: "От эффектного входа в салон до воздушного подъема суфле Гран Марнье — это лучший ужин в Париже. Абсолютный мастер-класс по роскоши.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [current]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-luxury-dark border-t border-gold/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="font-sans text-xs tracking-[0.4em] text-gold uppercase mb-3">
            Отзывы Гостей
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider mb-6">
            Отзывы о Yasin
          </h2>
          <div className="w-16 h-[1px] bg-gold" />
        </div>

        {/* Carousel Area */}
        <div className="relative min-h-[350px] sm:min-h-[280px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="glass-card-dark rounded-xl border border-gold/15 p-8 md:p-12 text-center flex flex-col items-center relative w-full"
            >
              <Quote size={40} className="text-gold/15 absolute top-6 left-8 pointer-events-none" />
              
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-gold fill-gold" />
                ))}
              </div>

              <p className="font-serif text-base sm:text-lg md:text-xl italic text-white leading-relaxed mb-8 max-w-2xl">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/40">
                  <img
                    src={testimonials[current].photo}
                    alt={testimonials[current].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <h4 className="font-serif text-sm text-white uppercase tracking-wider font-semibold">
                    {testimonials[current].name}
                  </h4>
                  <p className="font-sans text-[10px] text-gold tracking-widest uppercase">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute -left-4 lg:-left-16 top-1/2 -translate-y-1/2 text-white/50 hover:text-gold transition-colors duration-300 p-2.5 border border-white/5 hover:border-gold/30 bg-neutral-900/50 rounded-full cursor-none"
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute -right-4 lg:-right-16 top-1/2 -translate-y-1/2 text-white/50 hover:text-gold transition-colors duration-300 p-2.5 border border-white/5 hover:border-gold/30 bg-neutral-900/50 rounded-full cursor-none"
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > current ? 1 : -1);
                setCurrent(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border border-gold/40 ${
                current === idx ? "bg-gold scale-125" : "bg-transparent hover:bg-gold/30"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
