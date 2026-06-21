"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", subject: "", message: "" });
      }, 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-luxury-dark border-t border-gold/10">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="font-sans text-xs tracking-[0.4em] text-gold uppercase mb-3">
            Обратная Связь
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider mb-6">
            Контакты и Локация
          </h2>
          <div className="w-16 h-[1px] bg-gold" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Column 1: Details & Form */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card Address */}
              <div className="p-5 rounded bg-neutral-900/50 border border-white/5 flex gap-4">
                <div className="text-gold shrink-0 mt-1">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-white uppercase tracking-wider text-sm mb-2">Адрес</h4>
                  <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed">
                    18 Avenue Montaigne,<br />75008 Paris, Франция
                  </p>
                </div>
              </div>

              {/* Card Reservations */}
              <div className="p-5 rounded bg-neutral-900/50 border border-white/5 flex gap-4">
                <div className="text-gold shrink-0 mt-1">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-white uppercase tracking-wider text-sm mb-2">Бронирование</h4>
                  <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed">
                    Тел: +33 (0) 1 47 23 54 00<br />
                    Email: reserve@yasin-restaurant.com
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card-dark rounded-lg border border-gold/15 p-6 md:p-8">
              <h3 className="font-serif text-lg text-white uppercase tracking-wider mb-6">
                Запросы и Мероприятия
              </h3>
              
              {submitted ? (
                <div className="py-8 flex flex-col items-center justify-center text-center text-gold">
                  <Sparkles size={36} className="mb-4 animate-bounce" />
                  <p className="font-serif text-lg uppercase tracking-widest text-white mb-2">Сообщение Отправлено</p>
                  <p className="font-sans text-xs text-neutral-400">Наша консьерж-служба свяжется с Вами в течение 24 часов.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Ваше Имя"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-neutral-600"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Электронная почта"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-neutral-600"
                    />
                  </div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Тема (например, Банкет, Пресса, Особый вечер)"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-neutral-600"
                  />
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Ваше сообщение..."
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-neutral-600 resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-transparent border border-gold text-gold uppercase tracking-[0.2em] font-semibold text-xs rounded hover:bg-gold hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <span>Отправить сообщение</span>
                    <Send size={12} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Stylized Paris Vector Map */}
          <div className="lg:col-span-5 h-[400px] lg:h-auto min-h-[350px] relative rounded-lg border border-gold/20 bg-[#0d0d0d] overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 w-full h-full opacity-60">
              <svg viewBox="0 0 400 400" className="w-full h-full text-neutral-800" fill="none" stroke="currentColor" strokeWidth="0.8">
                {/* River Seine */}
                <path
                  d="M -10,220 C 80,210 120,280 200,260 C 280,240 320,130 410,120"
                  stroke="#1c2b3c"
                  strokeWidth="24"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.8"
                />
                <path
                  d="M -10,220 C 80,210 120,280 200,260 C 280,240 320,130 410,120"
                  stroke="#233a54"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.9"
                />

                {/* Street Grid lines */}
                <path d="M 50,0 L 50,400" strokeWidth="0.3" opacity="0.3" />
                <path d="M 120,0 L 120,400" strokeWidth="0.3" opacity="0.3" />
                <path d="M 230,0 L 230,400" strokeWidth="0.3" opacity="0.3" />
                <path d="M 310,0 L 310,400" strokeWidth="0.3" opacity="0.3" />
                <path d="M 0,80 L 400,80" strokeWidth="0.3" opacity="0.3" />
                <path d="M 0,180 L 400,180" strokeWidth="0.3" opacity="0.3" />
                <path d="M 0,300 L 400,300" strokeWidth="0.3" opacity="0.3" />

                {/* Main Avenues */}
                <line x1="0" y1="120" x2="250" y2="100" stroke="#333" strokeWidth="2.5" />
                <line x1="220" y1="95" x2="200" y2="230" stroke="#aa7c11" strokeWidth="1.8" opacity="0.5" />
                <path d="M 80,205 C 130,220 180,250 200,250" stroke="#333" strokeWidth="2" />

                {/* Arc de Triomphe */}
                <circle cx="230" cy="98" r="8" fill="#151515" stroke="#333" strokeWidth="1" />
                <text x="230" y="85" fill="#444" fontSize="6" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">ТРИУМФАЛЬНАЯ АРКА</text>
                
                {/* Eiffel Tower */}
                <polygon points="115,225 125,225 120,200" fill="#151515" stroke="#333" strokeWidth="1" />
                <text x="120" y="237" fill="#444" fontSize="6" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">ЭЙФЕЛЕВА БАШНЯ</text>

                {/* Pulsing Pin - Yasin */}
                <g className="cursor-pointer">
                  <circle cx="210" cy="160" r="14" fill="#FFD700" opacity="0.15" className="animate-ping" style={{ transformOrigin: "210px 160px" }} />
                  <circle cx="210" cy="160" r="8" fill="#FFD700" opacity="0.3" className="animate-pulse" style={{ transformOrigin: "210px 160px" }} />
                  <circle cx="210" cy="160" r="4.5" fill="#FFD700" stroke="#000" strokeWidth="1" />
                </g>
              </svg>
            </div>

            {/* Map Overlay Info */}
            <div className="relative z-10 m-6 p-4 rounded glass-card-dark border border-gold/20 flex flex-col gap-1 text-left self-end w-[85%] sm:w-[70%]">
              <span className="font-serif text-xs text-gold uppercase tracking-[0.2em] font-semibold">
                Yasin
              </span>
              <p className="font-sans text-[10px] text-neutral-400">
                18 Avenue Montaigne, 8-й округ, Париж.
              </p>
              <span className="font-sans text-[9px] text-gold-light mt-1 flex items-center gap-1">
                <span>✦ Доступны услуги парковщика</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
