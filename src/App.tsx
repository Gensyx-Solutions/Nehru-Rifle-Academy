import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Target, ArrowUp, Sparkles } from "lucide-react";

import Hero from "./components/Hero";
import About from "./components/About";
import Training from "./components/Training";
import Match from "./components/Match";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "training", label: "Training" },
    { id: "match", label: "Match" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  // Scroll handler for header style and Active link highlight
  useEffect(() => {
    const handleScroll = () => {
      // 1. Header style change
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // 2. Scroll-to-top button appearance
      if (window.scrollY > 600) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    window.scrollTo({
      top: 0,
      behavior: "instant" as any,
    });
  };

  return (
    <div className="relative min-h-screen bg-linen-50 text-forest-800 flex flex-col justify-between selection:bg-sage-500 selection:text-linen-50 overflow-x-hidden">
      
      {/* 1. Header */}
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
          scrolled ? "top-4 scale-[0.98]" : "top-0 scale-100"
        }`}
      >
        <div
          className={`w-full transition-all duration-500 rounded-full flex items-center justify-between ${
            scrolled
              ? "bg-white/80 backdrop-blur-xl px-6 py-3.5 border border-linen-200/80 shadow-md shadow-forest-950/5"
              : "bg-transparent py-6 border-b border-transparent px-4"
          }`}
        >
          
          {/* Logo Brand */}
          <button
            onClick={() => handleNavigate("home")}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="p-2 rounded-full bg-sage-500/10 border border-sage-500/20 text-sage-500 group-hover:bg-sage-500 group-hover:text-linen-50 transition-all duration-300">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-sm sm:text-base tracking-tight text-forest-900 block leading-none">
                NEHRU COLLEGE
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-sage-500 block mt-1 leading-none uppercase font-semibold">
                RIFLE CLUB
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-linen-100/30 p-1 rounded-full border border-linen-200/30">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeSection === link.id
                    ? "text-white bg-sage-500 shadow-sm"
                    : "text-forest-500 hover:text-forest-900 hover:bg-linen-100/50"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Quick Contact Desk Action */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavigate("contact")}
              className="px-5 py-2.5 bg-sage-500 hover:bg-sage-600 text-linen-50 text-xs font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Hamburg Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full bg-white/90 border border-linen-200 text-forest-500 hover:text-forest-900 shadow-sm cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </header>

      {/* 2. Mobile Nav Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-x-4 top-24 z-45 bg-white/95 backdrop-blur-xl border border-linen-200/80 rounded-3xl py-6 px-5 flex flex-col gap-3 shadow-xl lg:hidden text-left"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className={`w-full p-3 rounded-xl text-xs font-bold tracking-wider uppercase text-left transition-all cursor-pointer ${
                  activeSection === link.id
                    ? "text-sage-500 bg-sage-500/10 border border-sage-500/20"
                    : "text-forest-500 hover:text-forest-900 border border-transparent hover:bg-linen-100/40"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate("contact")}
              className="w-full mt-2 py-3 bg-sage-500 hover:bg-sage-600 text-linen-50 text-xs font-semibold rounded-full shadow text-center cursor-pointer"
            >
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Sections Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className={activeSection === "home" ? "" : "pt-20"}
          >
            {activeSection === "home" && <Hero onNavigate={handleNavigate} />}
            {activeSection === "about" && <About />}
            {activeSection === "training" && <Training />}
            {activeSection === "match" && <Match />}
            {activeSection === "gallery" && <Gallery />}
            {activeSection === "contact" && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Floating action / Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-linen-50 hover:bg-linen-100 border border-sage-500/30 hover:border-sage-500 text-sage-500 shadow-lg transition-all cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
