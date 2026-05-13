"use client";

import FadeIn from "../animations/FadeIn";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#fdfbf7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Coffee Shop"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="space-y-6">
              <span className="text-[#b98b60] font-semibold uppercase tracking-widest text-sm">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2d2a26] tracking-tight leading-tight">
                Crafting Perfect Moments, <br /> One Cup at a Time.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Founded in 2024, NoteCoffee started with a simple mission: to bring the world's 
                finest beans to our local community. We believe that coffee is more than just 
                a beverage—it's an experience, a conversation, and a daily ritual.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Our baristas are artisans, dedicated to the science and soul of brewing. 
                Whether you're here for a quick espresso or a slow afternoon latte, 
                we ensure every drop is brewed to perfection.
              </p>
              
              <div className="pt-6 grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-[#b98b60]">100%</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-tighter">Arabica Beans</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-[#b98b60]">24/7</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-tighter">Passion</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
