"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Premium Preloader Intro */}
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main Experience (fade in after preloader completes) */}
      {!loading && (
        <div className="relative min-h-screen">
          {/* Custom Dual Inertia Cursor */}
          <CustomCursor />
          
          {/* Header Navigation */}
          <Navbar />
          
          {/* Sections */}
          <main>
            <Hero />
            <About />
            <Menu />
            <Gallery />
            <Reservation />
            <Testimonials />
            <Contact />
          </main>
          
          {/* Footer & Floating Contacts */}
          <Footer />
          <WhatsAppButton />
        </div>
      )}
    </>
  );
}
