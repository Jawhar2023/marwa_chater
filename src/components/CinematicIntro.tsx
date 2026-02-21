import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Piano } from "lucide-react";

export default function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 500);
    }, 4500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setShow(false);
    setTimeout(onComplete, 500);
  };

  const keys = new Array(12).fill(0);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-300/20 blur-3xl"
          />

          <div className="text-center relative z-10">
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: [0, -10, 0], opacity: 1 }}
              transition={{ delay: 0.3, duration: 3, repeat: Infinity }}
              className="flex justify-center mb-8"
            >
              <Piano size={70} className="text-yellow-400" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="font-serif text-4xl md:text-7xl font-bold text-white mb-10 tracking-widest"
            >
              Marwa Chater
            </motion.h1>

            <div className="flex justify-center gap-[2px]">
              {keys.map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 1 + i * 0.08,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  className="w-6 h-24 bg-white rounded-b-md shadow-lg"
                />
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="text-xs uppercase tracking-[0.5em] text-gray-300 mt-6"
            >
              Professeur de piano
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={handleSkip}
            className="absolute bottom-10 right-10 text-xs uppercase tracking-widest text-gray-400 hover:text-yellow-400 border border-gray-600 px-4 py-2 rounded-full transition-colors"
          >
            Passer →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
