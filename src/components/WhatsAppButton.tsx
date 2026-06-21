"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const handleWhatsAppRedirect = () => {
    const phoneNumber = "1234567890";
    const message = encodeURIComponent(
      "Здравствуйте, ресторан Yasin! Хотел бы узнать о бронировании столика."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <motion.button
      onClick={handleWhatsAppRedirect}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark text-black shadow-2xl shadow-gold/30 flex items-center justify-center group"
      aria-label="Связаться через WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-gold opacity-40 animate-ping pointer-events-none" />
      <span className="absolute -inset-2 rounded-full border border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <MessageCircle size={24} className="stroke-[2]" />
    </motion.button>
  );
}
