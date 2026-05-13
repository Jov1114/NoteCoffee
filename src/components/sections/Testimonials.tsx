"use client";

import FadeIn from "../animations/FadeIn";
import { StarIcon } from "@heroicons/react/24/solid";

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "Freelance Designer",
    comment: "The atmosphere here is perfect for getting work done. And the signature latte? Pure magic.",
    stars: 5
  },
  {
    name: "Michael Chen",
    role: "Coffee Enthusiast",
    comment: "Best cold brew in the city, hands down. You can tell they really care about the quality of their beans.",
    stars: 5
  },
  {
    name: "Aisha Putri",
    role: "Local Resident",
    comment: "My daily go-to spot. The baristas are friendly and the croissant is always fresh and flaky.",
    stars: 4
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <FadeIn direction="up">
            <span className="text-[#b98b60] font-semibold uppercase tracking-widest text-sm">
              Voices of our Guests
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2d2a26] mt-4 tracking-tight">
              Testimonials
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <FadeIn key={review.name} delay={index * 0.1} direction="up">
              <div className="p-8 rounded-3xl bg-[#fdfbf7] border border-gray-100 flex flex-col h-full">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon 
                      key={i} 
                      className={`w-5 h-5 ${i < review.stars ? "text-[#b98b60]" : "text-gray-200"}`} 
                    />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 flex-grow">
                  "{review.comment}"
                </p>
                <div>
                  <h4 className="font-bold text-[#2d2a26]">{review.name}</h4>
                  <p className="text-sm text-[#b98b60]">{review.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
