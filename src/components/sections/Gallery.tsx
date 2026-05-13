"use client";

import FadeIn from "../animations/FadeIn";

const images = [
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1507133750040-4a8f5700e53f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?auto=format&fit=crop&q=80&w=800",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#fdfbf7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <FadeIn direction="up">
            <span className="text-[#b98b60] font-semibold uppercase tracking-widest text-sm">
              The Vibe
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2d2a26] mt-4 tracking-tight">
              Our Gallery
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <FadeIn key={index} delay={index * 0.1} direction="up" className={index === 1 ? "md:row-span-2" : ""}>
              <div className="relative h-full w-full overflow-hidden rounded-2xl aspect-square md:aspect-auto md:min-h-[300px]">
                <img 
                  src={img} 
                  alt={`Gallery ${index}`}
                  className="object-cover w-full h-full hover:scale-110 transition-transform duration-700 cursor-pointer"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
