import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/6.png";

const notes = ["♩", "♪", "♫", "♬", "𝅗𝅥", "𝅘𝅥𝅮"];

function FloatingNote({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, bottom: "10%", fontSize: `${size}px`, color: "hsl(var(--gold) / 0.5)" }}
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: [0, 0.35, 0], y: -180, rotate: [0, 20, -10, 0] }}
      transition={{ duration: 4, delay, repeat: Infinity, repeatDelay: Math.random() * 3 + 1 }}
    >
      {notes[Math.floor(Math.random() * notes.length)]}
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const floatingNotes = [
    { delay: 0, x: 5, size: 22 },
    { delay: 0.8, x: 20, size: 16 },
    { delay: 1.5, x: 55, size: 20 },
    { delay: 2.2, x: 72, size: 18 },
    { delay: 0.4, x: 88, size: 14 },
    { delay: 1.1, x: 40, size: 26 },
    { delay: 2.8, x: 32, size: 12 },
    { delay: 3.2, x: 80, size: 24 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden bg-background"
    >
      {/* Hero image layer with parallax (React / Framer Motion) */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        style={{ y: heroY, scale: heroScale }}
      >
        <div
          className="absolute inset-0 hero-photo-kenburns"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Golden light pulse (natural window light) */}
        <div className="absolute inset-0 hero-golden-pulse" aria-hidden />
      </motion.div>

      {/* Framer Motion: moving shine (piano/floor reflection) */}
      <motion.div
        className="absolute inset-0 z-[1] pointer-events-none"
        aria-hidden
        initial={false}
        animate={{
          x: ["-100%", "120%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatDelay: 4,
          ease: "easeInOut",
        }}
        style={{
          width: "40%",
          maxWidth: 400,
          height: "100%",
          background:
            "linear-gradient(105deg, transparent 0%, rgba(255,252,240,0.08) 45%, rgba(255,248,220,0.12) 50%, rgba(255,252,240,0.08) 55%, transparent 100%)",
        }}
      />

      {/* Overlay: vignette + left text area for readability */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 72% 40%, transparent 35%, rgba(0,0,0,0.45) 100%), linear-gradient(108deg, rgba(12,10,8,0.88) 0%, rgba(12,10,8,0.55) 42%, transparent 60%)",
        }}
      />

      {/* Video-style moving sweep */}
      <div className="hero-sweep z-[5]" aria-hidden />

      {/* Floating Notes */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {floatingNotes.map((n, i) => (
          <FloatingNote key={i} {...n} />
        ))}
      </div>

      {/* Main layout: text centered */}
      <div className="relative z-20 flex flex-col items-center justify-center max-w-3xl w-full mx-auto px-6 sm:px-8 pt-28 sm:pt-32 pb-24 min-h-screen gap-8 text-center">
        <div className="flex flex-col items-center max-w-2xl">
          {/* Label with accent */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="w-10 h-px bg-gradient-to-r from-transparent to-amber-400/80 rounded-full shrink-0" />
            <span className="hero-label">Formation piano premium</span>
            <span className="w-10 h-px bg-gradient-to-l from-transparent to-amber-400/80 rounded-full shrink-0" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display hero-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-5"
            style={{ color: "hsl(42 30% 98%)" }}
          >
            Apprenez le piano.{" "}
            <span className="text-gold-gradient italic">Ressentez la musique.</span>
            <br />
            <span style={{ color: "hsl(40 20% 94%)" }}>Devenez l'artiste.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.8 }}
            className="font-body text-lg md:text-xl max-w-xl mx-auto mb-2 font-medium leading-relaxed hero-lead"
          >
            Apprenez le piano plus vite — même si vous n'avez jamais joué.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 1 }}
            className="font-body text-base mb-9 hero-muted"
          >
            Cours personnalisés pour enfants et adultes. Commencez aujourd'hui.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-9 justify-center"
          >
            <a
              href="#booking"
              className="hero-cta-primary px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-[1.02] text-center"
            >
              Réserver un cours d'essai gratuit
            </a>
            <a
              href="#results"
              className="hero-cta-secondary px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 text-center"
            >
              Voir les résultats des élèves
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.45 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {[
              { icon: "⭐", text: "Note 4,9" },
              { icon: "🎓", text: "Certifié" },
              { icon: "🎹", text: "500+ élèves" },
              { icon: "🏆", text: "15 ans d'exp." },
            ].map((badge, i) => (
              <div key={i} className="hero-badge flex items-center gap-2 px-4 py-2.5 rounded-full">
                <span className="opacity-90">{badge.icon}</span>
                <span className="font-body text-sm">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="section-label text-white/70">Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 opacity-60"
          style={{ background: "var(--gradient-gold)" }}
        />
      </motion.div>
    </section>
  );
}
