"use client";

import FadeIn from "../animations/FadeIn";

const menuItems = [
  {
    name: "Signature Latte",
    price: "Rp 35.000",
    description: "Espresso with steamed milk and a hint of vanilla.",
    image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=600",
    tag: "Bestseller"
  },
  {
    name: "Cold Brew",
    price: "Rp 32.000",
    description: "12-hour steeped coffee for a smooth, low-acid taste.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600",
    tag: "Popular"
  },
  {
    name: "Caramel Macchiato",
    price: "Rp 38.000",
    description: "Freshly steamed milk with vanilla-flavored syrup.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=600",
    tag: ""
  },
  {
    name: "Croissant Royale",
    price: "Rp 28.000",
    description: "Buttery, flaky pastry baked fresh every morning.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600",
    tag: "Fresh"
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <FadeIn direction="up">
            <span className="text-[#b98b60] font-semibold uppercase tracking-widest text-sm">
              Our Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2d2a26] mt-4 tracking-tight">
              Featured Menu
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.1} direction="up">
              <div className="group bg-[#fdfbf7] rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500">
                <div className="relative h-64 w-full overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-[#b98b60] text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-[#2d2a26]">{item.name}</h3>
                    <span className="text-[#b98b60] font-bold">{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
