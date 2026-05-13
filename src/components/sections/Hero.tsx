"use client";

import Link from "next/link";
import FadeIn from "../animations/FadeIn";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#2d2a26]">
      {/* Background Image Placeholder with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#fdfbf7]/20 z-10" />

      <div className="relative z-20 text-center px-6">
        <FadeIn direction="up" duration={1} delay={0.2}>
          <span className="text-[#c5a880] font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">
            Welcome to NoteCoffee
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-8">
            Elevate Your <br />
            <span className="text-[#c5a880]">Coffee Ritual</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience the finest artisanal brews in a space designed for comfort, 
            creativity, and community.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#menu">
              <Button size="lg">Explore Menu</Button>
            </Link>
            <Link href="#about">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#2d2a26]">
                Our Story
              </Button>
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
