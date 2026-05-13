import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2d2a26] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            NOTE<span className="text-[#b98b60]">COFFEE</span>
          </Link>
          <p className="mt-4 text-gray-400 max-w-sm">
            Experience the art of coffee brewing in a space designed for comfort and inspiration.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="#about" className="hover:text-[#b98b60] transition-colors">About</Link></li>
            <li><Link href="#menu" className="hover:text-[#b98b60] transition-colors">Menu</Link></li>
            <li><Link href="#gallery" className="hover:text-[#b98b60] transition-colors">Gallery</Link></li>
            <li><Link href="#location" className="hover:text-[#b98b60] transition-colors">Location</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-gray-400">
            <li>hello@notecoffee.id</li>
            <li>+62 878 3800 3185</li>
            <li>Jl. Kopi No. 123, Jakarta</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} NOTECOFFEE. All rights reserved.
      </div>
    </footer>
  );
}
