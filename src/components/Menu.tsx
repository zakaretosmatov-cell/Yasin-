"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wine, Sparkles } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: "starters" | "mains" | "desserts" | "drinks";
  image: string;
  tag?: string;
  spicy?: boolean;
}

const menuItems: MenuItem[] = [
  // Starters
  {
    id: "s1",
    name: "Жареное Фуа-Гра",
    price: "€46",
    description: "Обжаренная утиная печень, карамелизированный инжир, хрустящая бриошь, редукция из выдержанного портвейна.",
    category: "starters",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400",
    tag: "Фирменное",
  },
  {
    id: "s2",
    name: "Карпаччо из Сен-Жак",
    price: "€38",
    description: "Тонко нарезанный дикий морской гребешок, пальчиковый лайм, белое трюфельное масло, морская соль, микрозелень.",
    category: "starters",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400",
  },
  {
    id: "s3",
    name: "Аквитанская икра",
    price: "€140",
    description: "30 г премиальной аквитанской икры, гречишные блины, традиционная фермерская сметана, перепелиный желток.",
    category: "starters",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=400",
    tag: "Роскошь",
  },

  // Mains
  {
    id: "m1",
    name: "Филе-Миньон Вагю",
    price: "€82",
    description: "Филе японской говядины Вагю А5 (Миядзаки), пастернаковое пюре, дикие лисички, соус на костном мозге.",
    category: "mains",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400",
    tag: "Рекомендуем",
  },
  {
    id: "m2",
    name: "Омар Термидор",
    price: "€75",
    description: "Классический хвост бретонского омара, запеченный с коньяком, дижонской горчицей, сыром Грюйер и эстрагоном.",
    category: "mains",
    image: "https://images.unsplash.com/photo-1559742811-82428b49223b?q=80&w=400",
  },
  {
    id: "m3",
    name: "Утка в диком апельсине",
    price: "€58",
    description: "Запеченная утиная грудка из Шаллана, карамелизированная глазурь из севильского апельсина, пряный помад из батата.",
    category: "mains",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400",
  },

  // Desserts
  {
    id: "d1",
    name: "Суфле Гран Марнье",
    price: "€28",
    description: "Классическое воздушное суфле с апельсиновым ликером, подается с мороженым из мадагаскарской ванили.",
    category: "desserts",
    image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?q=80&w=400",
  },
  {
    id: "d2",
    name: "Классический Мильфей",
    price: "€24",
    description: "Слоеные коржи с карамельной корочкой, крем из таитянской ванили, глазурь из соленой карамели.",
    category: "desserts",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=400",
    tag: "Классика",
  },

  // Drinks
  {
    id: "dr1",
    name: "Монарх",
    price: "€32",
    description: "Шампанское Louis Roederer Cristal, коньяк с добавлением пищевого золота, экстракт шафрана, ангостура.",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400",
    tag: "Эксклюзив",
  },
  {
    id: "dr2",
    name: "Шато Марго 2015",
    price: "€95",
    description: "Бокал престижного вина Margaux Bordeaux Premier Grand Cru Classé. Элегантная структура с тонкими танинами.",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=400",
  },
];

const categories = [
  { id: "all", name: "Все Шедевры" },
  { id: "starters", name: "Закуски" },
  { id: "mains", name: "Основные Блюда" },
  { id: "desserts", name: "Десерты" },
  { id: "drinks", name: "Элитные Коктейли" },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems = menuItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-luxury-dark border-t border-gold/10">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="font-sans text-xs tracking-[0.4em] text-gold uppercase mb-3">
            Кулинарная Селекция
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider mb-6">
            Престижное Меню
          </h2>
          <div className="w-16 h-[1px] bg-gold mb-6" />
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-xl">
            Оцените идеальный баланс классических гастрономических традиций и авангардного кулинарного искусства ресторации Yasin.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 font-serif text-xs md:text-sm uppercase tracking-widest transition-all duration-300 rounded relative ${
                activeCategory === cat.id
                  ? "text-black bg-gold font-bold"
                  : "text-neutral-400 hover:text-white border border-white/10 hover:border-gold/30"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="glass-card-dark flex flex-col sm:flex-row gap-6 p-6 rounded-lg border border-gold/15 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Image */}
                <div className="w-full sm:w-32 h-32 rounded overflow-hidden relative shrink-0 border border-gold/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-serif text-lg text-white group-hover:text-gold transition-colors duration-300 uppercase tracking-wider">
                        {item.name}
                      </h3>
                      <span className="font-serif text-lg text-gold font-bold shrink-0">
                        {item.price}
                      </span>
                    </div>

                    <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed pr-6 mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Badges/Tags */}
                  <div className="flex items-center gap-3">
                    {item.tag && (
                      <span className="flex items-center gap-1 text-[9px] font-sans tracking-widest uppercase text-gold font-bold px-2 py-0.5 border border-gold/40 rounded bg-gold/5">
                        <Sparkles size={10} />
                        {item.tag}
                      </span>
                    )}
                    {item.category === "drinks" && (
                      <span className="text-neutral-500 text-[10px] flex items-center gap-1">
                        <Wine size={12} />
                        Погреб Престиж
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
