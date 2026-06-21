"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // Progress counter animation
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 100,
      duration: 2.2,
      ease: "power1.inOut",
      onUpdate: () => {
        setPercent(Math.floor(obj.val));
      },
    });

    // Intro Animations
    const tl = gsap.timeline({
      onComplete: () => {
        // Exit animation
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: onComplete,
        });
      },
    });

    // Animate SVG path (drawing effect) and logo fade in
    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
    );

    // Animate path draw
    const path = logoRef.current?.querySelector("path");
    if (path) {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      tl.to(
        path,
        { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" },
        "-=0.6"
      );
    }

    // Text letter reveal
    tl.fromTo(
      textRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      "-=0.8"
    );

    // Tagline fade
    tl.fromTo(
      taglineRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    );

    // Progress bar line animation
    tl.fromTo(
      progressRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 2.0, ease: "power1.inOut" },
      0.2
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-luxury-dark select-none"
    >
      <div className="flex flex-col items-center max-w-md w-full px-6 text-center">
        {/* Luxury Crest SVG */}
        <svg
          ref={logoRef}
          className="w-24 h-24 mb-6 text-gold fill-none"
          viewBox="0 0 100 100"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          {/* Inner luxury abstract shapes */}
          <path
            d="M 50,15 
               C 35,25 25,35 25,50 
               C 25,65 35,75 50,85 
               C 65,75 75,65 75,50 
               C 75,35 65,25 50,15 Z 
               M 50,25 
               C 42,32 35,40 35,50 
               C 35,60 42,68 50,75 
               C 58,75 65,60 65,50 
               C 65,40 58,32 50,25 Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Floating gold stars in SVG */}
          <circle cx="50" cy="50" r="3" fill="currentColor" />
          <circle cx="50" cy="35" r="1.5" fill="currentColor" />
          <circle cx="50" cy="65" r="1.5" fill="currentColor" />
        </svg>

        {/* Title */}
        <div
          ref={textRef}
          className="font-serif text-4xl md:text-5xl tracking-[0.3em] text-white uppercase mb-2"
        >
          Yasin
        </div>

        {/* Subtitle */}
        <div
          ref={taglineRef}
          className="font-serif text-xs md:text-sm tracking-[0.25em] text-gold uppercase opacity-80 mb-12"
        >
          Высокая Парижская Кухня
        </div>

        {/* Progress Bar Container */}
        <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden mb-3">
          <div
            ref={progressRef}
            className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-gold-dark via-gold to-gold-light origin-left"
          />
        </div>

        {/* Percentage text */}
        <div className="font-serif text-xs tracking-widest text-gold-light opacity-60">
          {percent}%
        </div>
      </div>
    </div>
  );
}
