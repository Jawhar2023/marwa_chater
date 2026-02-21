import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Music } from "lucide-react";

const navItems = [
  { label: "À propos", href: "#about" },
  { label: "Programmes", href: "#programs" },
  { label: "Résultats", href: "#results" },
  { label: "Témoignages", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-card py-3 shadow-card" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
              <Music className="w-4 h-4" style={{ color: "hsl(var(--piano-black))" }} />
            </div>
            <span className="font-display text-xl tracking-wide text-foreground">
              Grand<span className="text-gold-gradient">Piano</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 hover-gold-underline"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#booking"
              className="px-5 py-2 rounded-full bg-gradient-gold text-sm font-semibold transition-all duration-300 hover:shadow-gold hover:scale-105"
              style={{ color: "hsl(0 0% 100%)" }}
            >
              Réserver un essai gratuit
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass-card pt-24 px-6"
            style={{ background: "hsl(45 30% 97% / 0.97)" }}
          >
            <div className="flex flex-col gap-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-display text-3xl text-foreground hover:text-gold-gradient transition-all"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-8 py-4 rounded-full bg-gradient-gold text-center text-lg font-semibold"
                style={{ color: "hsl(0 0% 100%)" }}
              >
                Réserver un essai gratuit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
