import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import FadeIn from "@/components/animations/FadeIn";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        
        {/* Location Section */}
        <section id="location" className="py-24 bg-[#fdfbf7]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <FadeIn direction="up">
                <span className="text-[#b98b60] font-semibold uppercase tracking-widest text-sm">
                  Find Us
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-[#2d2a26] mt-4 tracking-tight">
                  Location & Hours
                </h2>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <FadeIn direction="right">
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-2">Address</h4>
                    <p className="text-gray-600">Jl. Kopi No. 123, Kebayoran Baru, Jakarta Selatan</p>
                  </div>
                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-2">Hours</h4>
                    <p className="text-gray-600">Monday - Friday: 08.00 - 22.00</p>
                    <p className="text-gray-600">Saturday - Sunday: 09.00 - 23.00</p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Phone</h4>
                    <p className="text-gray-600">+62 878 3800 3185</p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn direction="left" delay={0.2}>
                <div className="relative aspect-square md:aspect-video w-full bg-gray-200 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center text-gray-400">
                  <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                    alt="Map"
                    className="object-cover w-full h-full opacity-50 grayscale"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white px-6 py-3 rounded-full shadow-xl text-[#2d2a26] font-bold">
                      Open in Maps
                    </span>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
