import { useState, useEffect } from "react";
import {
  Laptop,
  Wind,
  MapPin,
  Instagram,
  ChevronRight,
  Star,
  Coffee,
  Navigation,
  Menu,
  X,
  Info,
} from "lucide-react";

/**
 * Types & Interfaces
 */
interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: string;
  desc: string;
  pairing: string;
  tags?: string[];
}

/**
 * Main Application Component
 */
const App = () => {
  // --- State Hooks ---
  const [activeCategory, setActiveCategory] = useState("All");
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- Effects ---
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- Data ---
  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Golden Banana",
      category: "Coffee",
      price: "3.000",
      desc: "V60 filter coffee with tropical banana notes and a golden caramel finish.",
      pairing: "Almond Croissant",
      tags: ["V60", "Signature"],
    },
    {
      id: 2,
      name: "Maple Matcha",
      category: "Matcha",
      price: "2.250",
      desc: "Ceremonial grade matcha whisked with pure maple syrup for a rich, earthy sweetness.",
      pairing: "Pecan Bar",
      tags: ["Bestseller", "Ceremonial"],
    },
    {
      id: 3,
      name: "Verde (Colombia)",
      category: "Coffee",
      price: "3.000",
      desc: "Bright notes of crisp apple, sweet sugarcane, and zesty lime.",
      pairing: "Cheese Croissant",
    },
    {
      id: 4,
      name: "Blueberry Matcha",
      category: "Matcha",
      price: "2.250",
      desc: "A vibrant, fruity infusion using high ceremonial grade matcha.",
      pairing: "London Cheesecake",
    },
    {
      id: 5,
      name: "London Cheesecake",
      category: "Dessert",
      price: "2.900",
      desc: "Our famous, velvety signature cheesecake with a buttery crust.",
      pairing: "Americano",
      tags: ["Famous"],
    },
    {
      id: 6,
      name: "Spanish Latte",
      category: "Coffee",
      price: "2.000",
      desc: "Sweetened silky milk perfectly complementing our blended espresso.",
      pairing: "Pecan Bar",
    },
    {
      id: 7,
      name: "Vanilla Matcha",
      category: "Matcha",
      price: "2.250",
      desc: "Smooth, creamy, and naturally sweet with a hint of organic vanilla.",
      pairing: "Mini Cookies",
    },
    {
      id: 8,
      name: "Almond Croissant",
      category: "Dessert",
      price: "2.500",
      desc: "Buttery layers infused with almond flavor and a crunchy streusel.",
      pairing: "Flat White",
    },
    {
      id: 9,
      name: "Secret Americano",
      category: "Coffee",
      price: "1.650",
      desc: "Our house-special preparation. A mystery you have to taste.",
      pairing: "Chocolate Cake",
    },
    {
      id: 10,
      name: "Pecan Bar",
      category: "Dessert",
      price: "1.750",
      desc: "Rich chocolate brownie base loaded with toasted pecans.",
      pairing: "Cortado",
    },
  ];

  const categories = ["All", "Coffee", "Matcha", "Dessert"];

  // --- Logic ---
  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A2421] selection:bg-[#C2996B] selection:text-white relative overflow-x-hidden">

      {/* Visual Enhancements: Film Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-9999 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Floating Action Bar (Sticky Conversion) */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] max-w-lg bg-[#1A2421]/95 backdrop-blur-xl border border-white/10 p-1.5 sm:p-2 rounded-full z-100 shadow-2xl flex justify-between items-center transition-all duration-500">
        <a
          href="#location"
          className="flex items-center gap-1 sm:gap-2 text-white px-3 sm:px-5 py-2.5 sm:py-3 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
        >
          <Navigation size={12} className="sm:w-3.5" /> Directions
        </a>
        <a
          href="#menu"
          className="bg-white text-black px-5 sm:px-8 py-2.5 sm:py-3 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-widest hover:bg-[#C2996B] hover:text-white transition-all"
        >
          Menu
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 sm:gap-2 text-white px-3 sm:px-5 py-2.5 sm:py-3 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
        >
          <Instagram size={12} className="sm:w-3.5" /> Instagram
        </a>
      </div>

      {/* Navigation Layer */}
      <nav
        className={`fixed top-0 w-full z-100 transition-all duration-500 px-6 ${isScrolled
            ? "py-4 bg-white/80 backdrop-blur-xl shadow-lg border-b border-black/5"
            : "py-8 bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Brand Logo */}
          <h1
            className={`text-2xl font-bold tracking-[0.4em] font-serif transition-colors duration-500 ${isScrolled ? "text-[#1A2421]" : "text-white"
              } hover:scale-105 cursor-pointer`}
          >
            KETH
          </h1>

          {/* App Links (Desktop) */}
          <div
            className={`hidden md:flex space-x-12 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-500 ${isScrolled ? "text-[#1A2421]" : "text-white/90"
              }`}
          >
            {["matcha", "menu", "vibe", "location"].map((item) => (
              <a key={item} href={`#${item}`} className="group relative py-1">
                {item
                  .replace("matcha", "The Matcha")
                  .replace("vibe", "Atmosphere")
                  .replace("location", "Visit")}
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C2996B] origin-right scale-x-0 transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          {/* Desktop Call to Action */}
          <div className="flex items-center gap-6">
            <button
              className={`hidden lg:block text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full border transition-all duration-500 ${isScrolled
                  ? "border-[#1A2421] text-[#1A2421] hover:bg-[#1A2421] hover:text-white"
                  : "border-white/30 text-white hover:bg-white hover:text-[#1A2421]"
                }`}
            >
              Book A Table
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 transition-colors ${isScrolled ? "text-[#1A2421]" : "text-white"
                }`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden absolute top-0 left-0 w-full h-screen bg-[#1A2421] transition-transform duration-700 ease-in-out ${mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
        >
          <div className="flex flex-col items-center justify-center h-full space-y-12 text-center">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white"
            >
              <X size={32} />
            </button>
            {["matcha", "menu", "vibe", "location"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif italic text-white hover:text-[#C2996B] transition-colors"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Header Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#1A2421]">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070"
            className="w-full h-full object-cover scale-110 animate-slow-zoom"
            alt="KETH Coffee Background"
          />
        </div>

        {/* Hero Content Area */}
        <div className="relative z-20 text-center px-6">
          <div className="overflow-hidden mb-4">
            <span className="text-[#C2996B] uppercase tracking-[0.5em] text-[10px] sm:text-xs font-bold block animate-reveal-up">
              Specialty Coffee & Matcha Lab
            </span>
          </div>

          <h2 className="text-white text-6xl sm:text-8xl md:text-[10rem] font-serif italic mb-10 leading-[0.85] tracking-tight animate-reveal-up-delayed">
            Small Space,
            <br />
            <span className="text-[#C2996B] relative inline-block">
              Big
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#C2996B] origin-left scale-x-0 animate-expand-line" />
            </span>{" "}
            Soul.
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up">
            <a
              href="#menu"
              className="group relative overflow-hidden bg-white text-[#1A2421] px-12 py-5 rounded-full font-bold uppercase tracking-widest transition-all duration-500 hover:pr-16"
            >
              <span className="relative z-10">Discover Menu</span>
              <ChevronRight
                size={18}
                className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
              />
            </a>
          </div>
        </div>

        {/* Scroll Motion Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-px h-12 bg-linear-to-b from-transparent via-white/50 to-transparent" />
        </div>
      </section>

      {/* Specialty Matcha Showcase */}
      <section
        id="matcha"
        className="py-24 sm:py-32 px-4 sm:px-6 bg-[#1A2421] text-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Matcha Info Content */}
          <div className="order-2 lg:order-1">
            <span className="text-[#C2996B] font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">
              Our Obsession
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif italic mb-8 leading-tight">
              The Best Matcha
              <br />
              in Kuwait.
            </h2>
            <p className="text-white/50 text-base sm:text-lg font-light leading-relaxed mb-12 max-w-xl">
              We exclusively use{" "}
              <span className="text-white font-medium underline underline-offset-8 decoration-[#C2996B]/30">
                Uji Ceremonial Grade Matcha
              </span>
              . Whisked to order for a smooth, vibrant energy.
            </p>

            {/* Top Matcha Items Table */}
            <div className="space-y-2">
              {menuItems
                .filter((i) => i.category === "Matcha")
                .slice(0, 3)
                .map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex justify-between items-center border-b border-white/5 py-6 hover:bg-white/3 px-4 transition-all duration-500 rounded-xl cursor-pointer"
                  >
                    <div className="transform group-hover:translate-x-3 transition-transform duration-500">
                      <h4 className="text-lg sm:text-xl font-medium group-hover:text-[#C2996B] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mt-2 group-hover:text-white/60 transition-colors">
                        Best paired with {item.pairing}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-[#C2996B] font-bold tracking-wider">
                        {item.price}
                      </span>
                      <div className="w-8 h-8 rounded-full border border-[#C2996B]/20 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                        <ChevronRight size={14} className="text-[#C2996B]" />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Matcha Decorative Media Section */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
            <div className="relative group w-full max-w-135">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)] transition-all duration-1000 ease-out group-hover:scale-[1.03] group-hover:-rotate-1">
                <img
                  src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=1000"
                  className="w-full h-auto object-cover block transition-transform duration-1000 group-hover:scale-110"
                  alt="Matcha Pour"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60" />
              </div>

              {/* Verified Choice Badge */}
              <div className="absolute -bottom-6 -left-6 sm:-left-12 bg-white/95 backdrop-blur-xl p-5 rounded-2xl text-[#1A2421] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20 transform transition-all duration-700 group-hover:scale-110 group-hover:-translate-y-4">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={10}
                      fill="#C2996B"
                      className="text-[#C2996B]"
                    />
                  ))}
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.15em]">
                  Verified Choice
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Collection Explorer */}
      <section
        id="menu"
        className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 sm:mb-24 gap-8">
          <div className="animate-reveal-up">
            <span className="text-[#C2996B] font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">
              Selection
            </span>
            <h2 className="text-5xl sm:text-7xl font-serif italic mb-4">
              The Collection
            </h2>
          </div>

          {/* Category Filter Toggles */}
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-500 border ${activeCategory === cat
                    ? "bg-[#1A2421] text-white border-[#1A2421] shadow-xl -translate-y-0.5"
                    : "border-gray-200 text-gray-400 hover:border-[#1A2421] hover:text-[#1A2421]"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-4">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedItem(item)}
              className="group relative flex justify-between items-start cursor-pointer py-6 border-b border-gray-300 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-[#FDFCF8] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom -z-10 rounded-xl" />

              <div className="flex-1 pr-4 transform transition-transform duration-500 group-hover:translate-x-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-medium group-hover:text-[#a66c2b] transition-colors">
                    {item.name}
                  </h3>
                  {item.tags?.includes("Signature") && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C2996B] animate-pulse" />
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-2 font-semibold leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.desc}
                </p>
              </div>

              <div className="flex flex-col items-end gap-3">
                <span className="font-bold text-lg tracking-tighter group-hover:text-[#C2996B] transition-colors">
                  {item.price}
                </span>
                <ChevronRight
                  size={14}
                  className="text-[#C2996B] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Atmospheric Layout Section */}
      <section
        id="vibe"
        className="py-24 sm:py-40 bg-[#FDFCF8] px-4 sm:px-6 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Design Features Column */}
            <div className="lg:col-span-5">
              <span className="text-[#C2996B] font-bold tracking-[0.5em] text-[10px] mb-6 block uppercase">
                The Space
              </span>
              <h2 className="text-4xl sm:text-6xl font-serif italic mb-10 leading-tight text-[#1A2421]">
                Designed for <br />
                Focus.
              </h2>

              <div className="space-y-4">
                {[
                  {
                    icon: <Laptop size={18} />,
                    title: "Productive Silence",
                    desc: "Ergonomic seating & no distractions",
                  },
                  {
                    icon: <Wind size={18} />,
                    title: "Natural Light",
                    desc: "Floor to ceiling windows",
                  },
                  {
                    icon: <Coffee size={18} />,
                    title: "Quiet Rituals",
                    desc: "Mindful brewing environment",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group relative p-6 rounded-2xl border border-gray-100 transition-all duration-500 cursor-pointer overflow-hidden bg-white/50"
                  >
                    <div className="absolute inset-0 bg-[#1A2421] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

                    <div className="relative z-10 flex items-start gap-5">
                      <div className="text-[#C2996B] group-hover:text-white transition-colors duration-500 mt-1">
                        {item.icon}
                      </div>
                      <div className="transform group-hover:translate-x-3 transition-transform duration-500">
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A2421] group-hover:text-white transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-400 font-light mt-1 group-hover:text-white/60 transition-colors">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Media Column */}
            <div className="lg:col-span-7 flex gap-4 sm:gap-8 items-start pt-10 lg:pt-0">
              <div className="flex-1 relative group rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-1000 hover:scale-[1.03]">
                <img
                  src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800"
                  className="w-full h-auto object-cover block"
                  alt="Interior View"
                />
              </div>

              <div className="flex-1 relative group rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] translate-y-16 transition-all duration-1000 hover:scale-[1.03]">
                <img
                  src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800"
                  className="w-full h-auto object-cover block"
                  alt="Coffee Detail"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Footer Layer */}
      <footer
        id="visit"
        className="bg-[#1A2421] text-white pt-32 pb-12 px-4 sm:px-6 rounded-t-[3rem]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center pb-20 border-b border-white/5">
            {/* Brand Story & Socials */}
            <div className="lg:col-span-5">
              <h1 className="text-4xl font-serif mb-6 tracking-widest">KETH</h1>
              <p className="text-white/40 font-light max-w-sm leading-relaxed mb-8">
                Crafting excellence since 2022. A specialty lab dedicated to the
                ritual of the pour.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-[#1A2421] transition-all duration-500"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-[#1A2421] transition-all duration-500"
                >
                  <MapPin size={18} />
                </a>
              </div>
            </div>

            {/* Operating Hours Block */}
            <div className="lg:col-span-7">
              <div className="bg-white/5 backdrop-blur-md p-8 sm:p-12 rounded-[2.5rem] border border-white/10">
                <span className="text-[#C2996B] text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block text-center sm:text-left">
                  Operating Hours
                </span>

                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-white/60 font-light">Weekdays</span>
                    <span className="font-medium tracking-widest">
                      06:00 — 23:00
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-white/60 font-light">Weekend</span>
                    <span className="font-medium tracking-widest">
                      07:00 — 00:00
                    </span>
                  </div>
                </div>

                <button className="w-full mt-10 py-5 bg-[#C2996B] text-[#1A2421] rounded-full font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white transition-colors duration-500">
                  Open Directions
                </button>
              </div>
            </div>
          </div>

          {/* Legal Information & Credits */}
          <div className="pt-12 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-[9px] uppercase tracking-[0.5em] text-white/100">
              © 2025 KETH Coffee Lab / Kuwait City
            </p>
            <div className="flex gap-8">
              <a
                href="#"
                className="text-[9px] uppercase tracking-[0.5em] text-white/100 hover:text-white transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-[9px] uppercase tracking-[0.5em] text-white/100 hover:text-white transition-colors"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Item Details Interactive Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <div
            className="absolute inset-0 bg-[#1A2421]/80 backdrop-blur-xl transition-opacity duration-700"
            onClick={() => setSelectedItem(null)}
          />

          <div className="relative bg-[#FDFCF8] w-[96%] sm:w-full max-w-2xl h-[85vh] sm:h-auto overflow-hidden rounded-t-[2.5rem] sm:rounded-3xl mb-0 sm:mb-0 mx-auto shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.4)] transform transition-all duration-500 animate-in slide-in-from-bottom-full">

            <div className="sm:hidden absolute top-4 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-200 rounded-full z-50" />

            <div className="flex flex-col md:flex-row h-full">

              <div className="h-[25%] sm:h-auto md:w-5/12 bg-[#1A2421] relative flex items-center justify-center p-8 overflow-hidden shrink-0">
                <div className="absolute inset-0 z-0">
                  <img
                    src={"https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800"}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover opacity-40 scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A2421] to-transparent" />
                </div>

                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-6 right-6 text-white/60 p-2 z-30"
                >
                  <X size={20} />
                </button>

                <div className="relative z-10 text-center">
                  <Coffee className="text-[#C2996B] mb-2 mx-auto" size={40} strokeWidth={0.5} />
                  <p className="text-[7px] tracking-[0.6em] uppercase text-white/30 font-bold">Keth Lab Series</p>
                </div>
              </div>

              <div className="flex-1 p-8 sm:p-14 flex flex-col justify-between bg-white relative overflow-y-auto">
                <div className="space-y-6">
                  <header>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-[1px] w-8 bg-[#C2996B]" />
                      <span className="text-[#C2996B] text-[9px] font-black uppercase tracking-[0.4em]">Ritual No. {selectedItem.id || '01'}</span>
                    </div>
                    <h3 className="text-3xl sm:text-5xl font-serif italic text-[#1A2421] leading-tight">
                      {selectedItem.name}
                    </h3>
                  </header>

                  <p className="text-gray-400 font-light text-base leading-relaxed">
                    {selectedItem.desc}
                  </p>

                  <div className="group bg-[#f5f2e9] p-4 rounded-2xl border border-gray-100">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm text-[#C2996B] shrink-0">
                        <Info size={18} strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em] block mb-1">Expert Pairing</span>
                        <p className="text-sm text-[#1A2421] font-medium leading-tight">
                          Savor with <span className="italic font-serif text-lg ml-1 text-[#C2996B]">{selectedItem.pairing}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-gray-50 pt-6 bg-white sticky bottom-0">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-300 font-bold uppercase tracking-widest">Investment</span>
                    <span className="text-xl font-light tracking-tighter text-[#1A2421]">{selectedItem.price} <span className="text-xs ml-1 font-bold">KWD</span></span>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="bg-[#1A2421] text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] active:scale-95 transition-all"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global CSS Inject Layer */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes slow-zoom { from { transform: scale(1); } to { transform: scale(1.1); } }
        .animate-slow-zoom { animation: slow-zoom 20s ease-in-out infinite alternate; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 1s ease-out 0.2s forwards; opacity: 0; }
        html { scroll-behavior: smooth; }
        img { max-width: 100%; height: auto; }
      `,
        }}
      />
    </div>
  );
};

export default App;
