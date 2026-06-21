"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Clock, Compass, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

interface BookingForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  requests: string;
}

const seatingOptions = [
  { id: "seine", name: "Вид на Сену", desc: "Премиальные столики у окон с видом на воду. Подходит для 2-4 гостей.", capacity: "2-4" },
  { id: "salon", name: "Главный Зал", desc: "Под исторической хрустальной люстрой. Живая классическая атмосфера.", capacity: "2-6" },
  { id: "chef", name: "У стойки шефа", desc: "Вид на открытую кухню и процесс сборки блюд. Комплимент от шеф-повара.", capacity: "1-2" },
  { id: "library", name: "Уединенный Уголок", desc: "Уединенный кабинет среди книг. Идеально для романтического вечера.", capacity: "2" },
];

export default function Reservation() {
  const [form, setForm] = useState<BookingForm>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    seating: "salon",
    requests: "",
  });

  const [errors, setErrors] = useState<Partial<BookingForm>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingCode, setBookingCode] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof BookingForm]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSeatingSelect = (id: string) => {
    setForm({ ...form, seating: id });
  };

  const validate = (): boolean => {
    const tempErrors: Partial<BookingForm> = {};
    if (!form.name.trim()) tempErrors.name = "Пожалуйста, введите Ваше имя";
    if (!form.email.trim()) {
      tempErrors.email = "Пожалуйста, введите Ваш email";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Некорректный адрес электронной почты";
    }
    if (!form.phone.trim()) tempErrors.phone = "Пожалуйста, введите номер телефона";
    if (!form.date) tempErrors.date = "Пожалуйста, выберите дату";
    if (!form.time) tempErrors.time = "Пожалуйста, выберите время";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const code = "YS-" + Math.floor(100000 + Math.random() * 900000);
      setBookingCode(code);
      setIsSuccess(true);

      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: NodeJS.Timeout = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(
          Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ["#FFD700", "#AA7C11", "#F3E5AB", "#ffffff"],
          })
        );
        confetti(
          Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ["#FFD700", "#AA7C11", "#F3E5AB", "#ffffff"],
          })
        );
      }, 250);
    }
  };

  return (
    <section id="reservation" className="relative py-24 md:py-32 bg-luxury-dark border-t border-gold/10">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="font-sans text-xs tracking-[0.4em] text-gold uppercase mb-3">
            Резерв Столика
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider mb-6">
            Онлайн Бронирование
          </h2>
          <div className="w-16 h-[1px] bg-gold mb-6" />
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-xl">
            Пожалуйста, бронируйте стол минимум за 24 часа. Для бронирований на компании более 8 человек, пожалуйста, свяжитесь с нами напрямую по телефону.
          </p>
        </div>

        <motion.div
          layout
          className="glass-card-dark rounded-xl border border-gold/15 p-6 md:p-12 overflow-hidden shadow-2xl relative"
        >
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Guests */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs uppercase tracking-widest text-gold-light flex items-center gap-2">
                      <Users size={14} className="text-gold" />
                      Гости
                    </label>
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num} className="bg-neutral-900">
                          {num} {num === 1 ? "Гость" : num > 1 && num < 5 ? "Гостя" : "Гостей"}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs uppercase tracking-widest text-gold-light flex items-center gap-2">
                      <Calendar size={14} className="text-gold" />
                      Дата
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                    />
                    {errors.date && (
                      <span className="text-[10px] text-red-500 font-sans tracking-wide mt-1">
                        {errors.date}
                      </span>
                    )}
                  </div>

                  {/* Time */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs uppercase tracking-widest text-gold-light flex items-center gap-2">
                      <Clock size={14} className="text-gold" />
                      Время
                    </label>
                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                    >
                      <option value="">Выберите время</option>
                      <optgroup label="Обед (Пн-Пт)" className="bg-neutral-950 text-neutral-400">
                        <option value="12:00" className="bg-neutral-900 text-white">12:00 PM</option>
                        <option value="12:30" className="bg-neutral-900 text-white">12:30 PM</option>
                        <option value="13:00" className="bg-neutral-900 text-white">01:00 PM</option>
                        <option value="13:30" className="bg-neutral-900 text-white">01:30 PM</option>
                      </optgroup>
                      <optgroup label="Ужин" className="bg-neutral-950 text-neutral-400">
                        <option value="18:30" className="bg-neutral-900 text-white">06:30 PM</option>
                        <option value="19:00" className="bg-neutral-900 text-white">07:00 PM</option>
                        <option value="19:30" className="bg-neutral-900 text-white">07:30 PM</option>
                        <option value="20:00" className="bg-neutral-900 text-white">08:00 PM</option>
                        <option value="20:30" className="bg-neutral-900 text-white">08:30 PM</option>
                        <option value="21:00" className="bg-neutral-900 text-white">09:00 PM</option>
                        <option value="21:30" className="bg-neutral-900 text-white">09:30 PM</option>
                      </optgroup>
                    </select>
                    {errors.time && (
                      <span className="text-[10px] text-red-500 font-sans tracking-wide mt-1">
                        {errors.time}
                      </span>
                    )}
                  </div>
                </div>

                {/* Seating Selector Layout */}
                <div className="flex flex-col gap-4">
                  <label className="font-sans text-xs uppercase tracking-widest text-gold-light flex items-center gap-2">
                    <Compass size={14} className="text-gold" />
                    Выберите зону в зале
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {seatingOptions.map((opt) => (
                      <div
                        key={opt.id}
                        onClick={() => handleSeatingSelect(opt.id)}
                        className={`p-4 rounded border cursor-none text-left transition-all duration-300 relative ${
                          form.seating === opt.id
                            ? "border-gold bg-gold/5 shadow-md shadow-gold/5"
                            : "border-white/10 bg-neutral-900/50 hover:border-gold/30 hover:bg-neutral-900"
                        }`}
                      >
                        <h4 className="font-serif text-sm text-white uppercase tracking-wider mb-1 flex items-center justify-between">
                          <span>{opt.name}</span>
                          <span className="text-[9px] font-sans px-1.5 py-0.2 bg-white/10 rounded tracking-widest text-neutral-400">
                            {opt.capacity}
                          </span>
                        </h4>
                        <p className="font-sans text-[10px] text-neutral-400 leading-relaxed">
                          {opt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guest Contact Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <input
                      type="text"
                      name="name"
                      placeholder="Ваше Имя"
                      value={form.name}
                      onChange={handleChange}
                      className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-500 font-sans tracking-wide mt-1">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <input
                      type="email"
                      name="email"
                      placeholder="Электронная почта"
                      value={form.email}
                      onChange={handleChange}
                      className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-500 font-sans tracking-wide mt-1">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Номер телефона"
                      value={form.phone}
                      onChange={handleChange}
                      className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                    />
                    {errors.phone && (
                      <span className="text-[10px] text-red-500 font-sans tracking-wide mt-1">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="flex flex-col gap-2">
                  <textarea
                    name="requests"
                    rows={3}
                    placeholder="Ваши особые пожелания (аллергии, диетические ограничения, день рождения, годовщина и т.д.)"
                    value={form.requests}
                    onChange={handleChange}
                    className="bg-neutral-900 border border-gold/20 rounded py-3 px-4 text-white text-sm focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    className="px-12 py-4 bg-gradient-to-r from-gold-dark to-gold text-black uppercase tracking-[0.25em] font-bold text-xs rounded hover:brightness-110 hover:shadow-xl hover:shadow-gold/25 transition-all duration-300"
                  >
                    Подтвердить бронирование
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  className="w-20 h-20 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold mb-6"
                >
                  <CheckCircle2 size={40} className="stroke-[1.5]" />
                </motion.div>

                <h3 className="font-serif text-2xl md:text-3xl text-white uppercase tracking-wider mb-3">
                  Бронь подтверждена
                </h3>
                <p className="font-sans text-sm text-neutral-400 max-w-md mb-8 leading-relaxed">
                  Благодарим Вас, <span className="text-white font-medium">{form.name}</span>. Столик в зоне <span className="text-white font-medium">{seatingOptions.find(o => o.id === form.seating)?.name}</span> зарезервирован на <span className="text-white font-medium">{form.date}</span> в <span className="text-white font-medium">{form.time}</span>.
                </p>

                <div className="bg-neutral-900/80 border border-gold/30 rounded px-8 py-4 mb-8">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-500 block mb-1">
                    Ваш код бронирования
                  </span>
                  <span className="font-serif text-2xl text-gold font-bold tracking-widest">
                    {bookingCode}
                  </span>
                </div>

                <p className="font-sans text-xs text-neutral-500 max-w-sm leading-normal">
                  Детали бронирования и цифровой билет отправлены на Вашу почту. Будем рады подарить Вам незабываемый вечер в Yasin.
                </p>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 font-sans text-xs uppercase tracking-widest text-gold hover:text-white border-b border-gold hover:border-white transition-colors duration-300 pb-1"
                >
                  Забронировать еще один стол
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
