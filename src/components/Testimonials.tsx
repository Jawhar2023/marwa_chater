import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Emma Rodriguez",
    age: "28 ans, graphiste",
    avatar: "ER",
    stars: 5,
    text: "J'ai essayé d'apprendre sur YouTube pendant 2 ans sans progrès. En 3 mois avec Marwa, je joue du Chopin. L'approche personnalisée fait tout.",
    result: "De zéro à Chopin en 3 mois",
  },
  {
    name: "James & Lily Park",
    age: "Parents d'une enfant de 8 ans",
    avatar: "JP",
    stars: 5,
    text: "Notre fille était timide et ne voulait pas travailler. Maintenant elle court au piano avant l'école. Marwa a fait de la musique un jeu. Nous sommes ravis.",
    result: "Enfant en concert à l'école",
  },
  {
    name: "David Thompson",
    age: "52 ans, ingénieur à la retraite",
    avatar: "DT",
    stars: 5,
    text: "Je pensais qu'à 50 ans c'était trop tard. Marwa m'a prouvé le contraire. J'ai joué « Moon River » à l'anniversaire de ma femme, elle en a pleuré de joie.",
    result: "Jouer en famille à 52 ans",
  },
  {
    name: "Aisha Patel",
    age: "19 ans, étudiante",
    avatar: "AP",
    stars: 5,
    text: "Les cours sont si bien structurés — je ne me perds jamais. Marwa explique tout avec clarté. En 2 mois je suis passée des gammes aux accords de jazz.",
    result: "Jouer du jazz en 2 mois",
  },
  {
    name: "Carlos Mendes",
    age: "35 ans, responsable marketing",
    avatar: "CM",
    stars: 5,
    text: "Le piano me permet de décompresser après le travail. Marwa a compris ce dont j'avais besoin — la musique comme thérapie, pas la pression. Un tournant pour mon bien-être.",
    result: "Le piano contre le stress",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" style={{ color: "hsl(var(--gold))" }} />
      ))}
    </div>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
      style={{
        background: "var(--gradient-gold)",
        color: "hsl(var(--piano-black))",
      }}
    >
      {initials}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Paroles d'élèves</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            De vrais élèves.{" "}
            <span className="text-gold-gradient italic">De vrais progrès.</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Plus de 500 élèves ont transformé leur rapport à la musique. Voici ce qu'ils en disent.
          </p>
        </motion.div>

        {/* Featured large testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative glass-card rounded-3xl p-10 md:p-14 mb-10 text-center max-w-4xl mx-auto"
          style={{ border: "1px solid hsl(var(--gold) / 0.2)" }}
        >
          <Quote
            className="w-12 h-12 mx-auto mb-6 opacity-30"
            style={{ color: "hsl(var(--gold))" }}
          />

          <motion.p
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-xl md:text-2xl italic text-foreground leading-relaxed mb-8"
          >
            "{testimonials[active].text}"
          </motion.p>

          <div className="flex justify-center mb-4">
            <StarRating count={testimonials[active].stars} />
          </div>

          <div className="flex items-center justify-center gap-4">
            <Avatar initials={testimonials[active].avatar} />
            <div className="text-left">
              <p className="font-display font-semibold text-foreground">{testimonials[active].name}</p>
              <p className="font-body text-sm text-muted-foreground">{testimonials[active].age}</p>
            </div>
          </div>

          <div
            className="mt-6 inline-block px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: "hsl(var(--gold) / 0.1)",
              border: "1px solid hsl(var(--gold) / 0.3)",
              color: "hsl(var(--gold))",
            }}
          >
            ✨ {testimonials[active].result}
          </div>

          {/* Nav */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-gold transition-all"
              style={{ border: "1px solid hsl(var(--border))" }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 24 : 8,
                    height: 8,
                    background: i === active ? "hsl(var(--gold))" : "hsl(var(--border))",
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-gold transition-all"
              style={{ border: "1px solid hsl(var(--border))" }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Mini cards grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass-card rounded-2xl p-6 cursor-pointer hover:border-gold transition-all duration-300"
              style={{ border: "1px solid hsl(var(--border))" }}
              onClick={() => setActive(i)}
            >
              <StarRating count={t.stars} />
              <p className="font-body text-sm text-muted-foreground mt-3 mb-4 line-clamp-3">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <Avatar initials={t.avatar} />
                <div>
                  <p className="font-body text-sm font-medium text-foreground">{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.age}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
