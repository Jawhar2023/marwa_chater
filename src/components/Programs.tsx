import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, ArrowRight } from "lucide-react";

const programs = [
  {
    icon: "🌱",
    title: "Piano débutant",
    subtitle: "Partir de zéro, progresser en confiance",
    who: "Adultes et ados, aucune expérience requise",
    duration: "Programme fondation 12 semaines",
    color: "hsl(43 74% 60%)",
    featured: false,
    outcomes: [
      "Jouer votre premier morceau en 30 jours",
      "Maîtriser posture et technique",
      "Lire une partition simple",
      "Installer une routine de travail",
      "Ressentir le plaisir de faire de la musique",
    ],
  },
  {
    icon: "🎹",
    title: "Programme enfants",
    subtitle: "Ludique, créatif et adapté à l'âge",
    who: "Enfants de 5 à 14 ans",
    duration: "Cursus mensuel continu",
    color: "hsl(43 90% 70%)",
    featured: true,
    outcomes: [
      "Apprentissage par le jeu",
      "Développer l'oreille musicale tôt",
      "Avancer à son rythme",
      "Participer aux auditions",
      "Cultiver l'amour de la musique",
    ],
  },
  {
    icon: "🏆",
    title: "Coaching avancé",
    subtitle: "Révelez votre potentiel artistique",
    who: "Niveau intermédiaire à avancé",
    duration: "Programme intensif sur mesure",
    color: "hsl(38 65% 50%)",
    featured: false,
    outcomes: [
      "Aborder répertoire classique et moderne",
      "Affirmer votre voix artistique",
      "Préparer examens ou concours",
      "Maîtriser la théorie avancée",
      "Enregistrer une démo professionnelle",
    ],
  },
];

export default function Programs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="programs" ref={ref} className="py-32 relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Nos programmes</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            Choisissez votre{" "}
            <span className="text-gold-gradient italic">parcours musical</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            Chaque élève est unique. Chaque parcours est personnel. Trouvez le programme qui vous correspond.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                prog.featured
                  ? "bg-gradient-to-b from-card to-secondary"
                  : "glass-card"
              }`}
              style={
                prog.featured
                  ? {
                      border: "1px solid hsl(var(--gold) / 0.5)",
                      boxShadow: "var(--shadow-gold)",
                    }
                  : {}
              }
            >
              {prog.featured && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                  style={{
                    background: "var(--gradient-gold)",
                    color: "hsl(var(--piano-black))",
                  }}
                >
                  Le plus populaire
                </div>
              )}

              <div className="text-4xl mb-4">{prog.icon}</div>
              <h3 className="font-display text-2xl font-bold mb-1">{prog.title}</h3>
              <p className="font-body text-sm text-muted-foreground mb-2">{prog.subtitle}</p>

              <div className="gold-line my-4" />

              <p className="font-body text-xs text-gold mb-1">👤 {prog.who}</p>
              <p className="font-body text-xs text-muted-foreground mb-6">⏱ {prog.duration}</p>

              <ul className="space-y-3 mb-8">
                {prog.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: prog.color }} />
                    <span className="font-body text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:gap-3"
                style={
                  prog.featured
                    ? {
                        background: "var(--gradient-gold)",
                        color: "hsl(0 0% 100%)",
                      }
                    : {
                        border: `1px solid ${prog.color}40`,
                        color: prog.color,
                      }
                }
              >
                Choisir ce programme
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
