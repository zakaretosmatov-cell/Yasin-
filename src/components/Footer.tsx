"use client";

import { Instagram, Facebook, Twitter, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-luxury-dark border-t border-gold/15 pt-20 pb-8 text-neutral-400 font-sans z-10">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <div className="font-serif text-2xl tracking-[0.2em] text-white uppercase">
            <span className="text-gold">Y</span>asin
          </div>
          <p className="text-sm leading-relaxed text-neutral-400">
            Настоящее искусство парижской высокой кухни. Три звезды Мишлен за кулинарное совершенство, безупречный сервис и изысканный интерьер.
          </p>
          <div className="flex items-center gap-4 text-white">
            <a href="#" className="p-2.5 rounded-full border border-gold/20 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="#" className="p-2.5 rounded-full border border-gold/20 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="#" className="p-2.5 rounded-full border border-gold/20 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300" aria-label="Twitter">
              <Twitter size={16} />
            </a>
          </div>
        </div>

        {/* Opening Hours Column */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-white uppercase text-base tracking-[0.2em] border-b border-gold/20 pb-3">
            Часы Работы
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex justify-between">
              <span>Понедельник — Пятница</span>
              <span className="text-white font-medium">12:00 — 23:00</span>
            </li>
            <li className="flex justify-between">
              <span>Суббота</span>
              <span className="text-white font-medium">17:00 — 00:00</span>
            </li>
            <li className="flex justify-between">
              <span>Воскресенье (Бранч)</span>
              <span className="text-white font-medium">11:00 — 16:00</span>
            </li>
            <li className="flex justify-between border-t border-white/5 pt-3">
              <span className="text-gold">Стол шефа (ежедневно)</span>
              <span className="text-gold font-semibold">19:30 — 23:00</span>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-white uppercase text-base tracking-[0.2em] border-b border-gold/20 pb-3">
            Навигация
          </h3>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            <li><a href="#home" className="hover:text-gold transition-colors duration-300">Главная</a></li>
            <li><a href="#about" className="hover:text-gold transition-colors duration-300">О нас</a></li>
            <li><a href="#menu" className="hover:text-gold transition-colors duration-300">Меню</a></li>
            <li><a href="#gallery" className="hover:text-gold transition-colors duration-300">Галерея</a></li>
            <li><a href="#reservation" className="hover:text-gold transition-colors duration-300">Бронирование</a></li>
            <li><a href="#testimonials" className="hover:text-gold transition-colors duration-300">Отзывы</a></li>
            <li><a href="#contact" className="hover:text-gold transition-colors duration-300">Контакты</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Карьера</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-white uppercase text-base tracking-[0.2em] border-b border-gold/20 pb-3">
            Рассылка
          </h3>
          <p className="text-sm text-neutral-400">
            Подпишитесь, чтобы первыми получать приглашения на закрытые дегустации и авторские вечера от шефа.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Ваш email"
              required
              className="w-full bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-neutral-600"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-dark to-gold text-black uppercase tracking-[0.2em] font-semibold text-xs py-3 rounded hover:brightness-110 transition-all duration-300"
            >
              Подписаться
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div>
          &copy; {currentYear} Yasin. Все права защищены.
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-gold transition-colors duration-300">Политика конфиденциальности</a>
          <a href="#" className="hover:text-gold transition-colors duration-300">Условия использования</a>
          <div className="flex items-center gap-1.5 text-gold-light">
            <ShieldCheck size={14} />
            <span>Сертифицировано Мишлен</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
