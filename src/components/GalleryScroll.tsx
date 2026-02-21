import { useRef } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";
import img1 from "@/assets/1.jpg";
import img10 from "@/assets/10.jpg";
import img11 from "@/assets/11.jpg";
import img8 from "@/assets/8.png";

const galleryItems = [
  { src: img1, label: "Cours & partage" },
  { src: img10, label: "Cours en duo" },
  { src: img11, label: "Jeunes talents" },
  { src: img8, label: "Marwa au piano" },
];

function GalleryTrack() {
  return (
    <>
      {galleryItems.map((item, i) => (
        <div
          key={`a-${i}`}
          className="flex-shrink-0 w-[min(85vw,380px)] rounded-2xl overflow-hidden shadow-lg"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
            <img
              src={item.src}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
              }}
            />
            <span className="absolute bottom-4 left-4 font-display font-semibold text-lg text-white drop-shadow-md">
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </>
  );
}

export default function GalleryScroll() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 relative overflow-hidden bg-background"
      aria-label="Galerie photos"
    >
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <p className="section-label mb-2">Galerie</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Explorer par <span className="text-gold-gradient italic">thème</span>
            </h2>
          </div>
        </motion.div>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--background)), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, hsl(var(--background)), transparent)",
          }}
        />

        <div className="overflow-hidden">
          <div
            className="gallery-scroll-track flex gap-6 py-2"
            style={{ width: "max-content" }}
          >
            <GalleryTrack />
            <GalleryTrack />
          </div>
        </div>
      </div>
    </section>
  );
}
