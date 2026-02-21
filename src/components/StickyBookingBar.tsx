import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function StickyBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 py-4 px-6"
            style={{
              background: "hsl(0 0% 100% / 0.97)",
              borderTop: "1px solid hsl(var(--gold) / 0.25)",
              backdropFilter: "blur(20px)",
            }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="hidden sm:block">
              <p className="font-display text-base font-semibold text-foreground">
                🎹 Prêt à commencer votre aventure musicale ?
              </p>
              <p className="font-body text-xs text-muted-foreground">
                Premier cours entièrement gratuit — sans engagement
              </p>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "white",
                }}
              >
                WhatsApp
              </a>
              <a
                href="#booking"
                className="flex-1 sm:flex-none flex items-center justify-center px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-gold"
                style={{
                  background: "var(--gradient-gold)",
                  color: "hsl(0 0% 100%)",
                }}
              >
                🔥 Réserver un essai gratuit
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
