"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: string;
}

const items: GalleryItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
    title: "Главный Обеденный Зал",
    category: "Атмосфера",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800",
    title: "Процесс Приготовления Фуа-Гра",
    category: "Кулинария",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800",
    title: "Исторический Погреб Grand Cru",
    category: "Винный Погреб",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
    title: "Шеф-повар Жан-Пьер Творит Искусство",
    category: "Кулинария",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    title: "Запеченное Филе Вагю (Миядзаки)",
    category: "Кулинария",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800",
    title: "Подача Фирменного Коктейля Монарх",
    category: "Бар",
  },
];

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setIndex(idx);
  const closeLightbox = () => setIndex(null);

  const prevImage = () => {
    if (index === null) return;
    setIndex((prev) => (prev === 0 ? items.length - 1 : (prev as number) - 1));
  };

  const nextImage = () => {
    if (index === null) return;
    setIndex((prev) => (prev === items.length - 1 ? 0 : (prev as number) + 1));
  };

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-luxury-dark border-t border-gold/10">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="font-sans text-xs tracking-[0.4em] text-gold uppercase mb-3">
            Визуальное Путешествие
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider mb-6">
            Галерея Ресторана
          </h2>
          <div className="w-16 h-[1px] bg-gold mb-6" />
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-xl">
            Взгляд на элегантность, историю и ювелирную кулинарную подготовку, которые характеризуют философию Yasin.
          </p>
        </div>

        {/* Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {items.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="break-inside-avoid relative group rounded overflow-hidden cursor-none border border-gold/15 shadow-xl bg-neutral-900"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <Maximize2 size={20} className="text-gold mb-3 absolute top-6 right-6" />
                <span className="font-sans text-[10px] text-gold tracking-widest uppercase mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg text-white uppercase tracking-wider">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 px-4"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-gold transition-colors duration-300 p-2 border border-white/10 hover:border-gold/30 rounded-full"
            >
              <X size={20} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-6 text-white/70 hover:text-gold transition-colors duration-300 p-3 border border-white/10 hover:border-gold/30 rounded-full hidden sm:block"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-6 text-white/70 hover:text-gold transition-colors duration-300 p-3 border border-white/10 hover:border-gold/30 rounded-full hidden sm:block"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image & Detail Area */}
            <div className="max-w-4xl w-full flex flex-col items-center gap-4">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full aspect-[4/3] max-h-[70vh] rounded overflow-hidden border border-gold/20"
              >
                <img
                  src={items[index].src}
                  alt={items[index].title}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Title & Stats */}
              <div className="text-center max-w-lg mt-2">
                <span className="font-sans text-[10px] text-gold tracking-widest uppercase mb-1 block">
                  {items[index].category}
                </span>
                <h3 className="font-serif text-lg md:text-xl text-white uppercase tracking-wider">
                  {items[index].title}
                </h3>
              </div>
            </div>

            {/* Mobile Controls */}
            <div className="absolute bottom-6 sm:hidden flex items-center gap-6">
              <button onClick={prevImage} className="text-white hover:text-gold text-sm tracking-widest uppercase font-serif">
                Назад
              </button>
              <span className="text-white/40 text-xs font-sans">
                {index + 1} / {items.length}
              </span>
              <button onClick={nextImage} className="text-white hover:text-gold text-sm tracking-widest uppercase font-serif">
                Вперед
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
