import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import studentImg from "@/assets/student-playing.jpg";

const timeline = [
  { day: "Jour 1", label: "Premières notes — vous jouez !" },
  { day: "Sem. 2", label: "Mélodies simples à deux mains" },
  { day: "Sem. 4", label: "Votre premier morceau complet" },
  { day: "Sem. 8", label: "Lecture fluide de la partition" },
  { day: "Mois 3", label: "Jouer pour la famille et les amis" },
  { day: "Mois 6", label: "Morceaux de niveau intermédiaire" },
];

const benefits = [
  { icon: "🎯", title: "Résultats rapides", desc: "Jouer de la vraie musique dès le premier jour" },
  { icon: "🧠", title: "Méthode éprouvée", desc: "Pédagogie qui accélère l'apprentissage" },
  { icon: "💡", title: "Personnalisé", desc: "Chaque cours adapté à vos objectifs et votre rythme" },
  { icon: "😊", title: "Ludique", desc: "Apprendre comme une découverte, pas une corvée" },
];

export default function Results() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="results" ref={ref} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, hsl(45 30% 97%) 0%, hsl(40 25% 93%) 50%, hsl(45 30% 97%) 100%)" }}
      />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(38 72% 55% / 0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">La transformation</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            Jouez votre premier morceau{" "}
            <span className="text-gold-gradient italic">en 30 jours</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            Nous ne vendons pas des cours, mais des résultats. Voici à quoi ressemble votre parcours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-6 top-4 bottom-4 w-px"
                style={{ background: "var(--gradient-gold)", opacity: 0.3 }}
              />

              {timeline.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-6 mb-8 last:mb-0"
                >
                  {/* Dot */}
                  <div
                    className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "hsl(var(--gold) / 0.15)", border: "1px solid hsl(var(--gold) / 0.4)" }}
                  >
                    <div className="w-3 h-3 rounded-full" style={{ background: "hsl(var(--gold))" }} />
                  </div>

                  <div className="pt-2">
                    <p className="font-body text-xs text-gold mb-1 tracking-wider uppercase">{step.day}</p>
                    <p className="font-display text-xl font-semibold text-foreground">{step.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image + Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="relative mb-8 rounded-2xl overflow-hidden">
              <img
                src={studentImg}
                alt="Élève au piano"
                className="w-full h-72 object-cover"
              />
              <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, hsl(40 25% 93% / 0.9) 0%, transparent 60%)" }}
              />
              <div className="absolute bottom-4 left-4 right-4 glass-card rounded-xl p-4">
                <p className="font-display text-lg font-semibold text-foreground">
                  « J'ai joué la Lettre à Élise après 6 semaines. Je n'aurais jamais cru pouvoir. »
                </p>
                <p className="font-body text-sm text-gold mt-1">— Marcus, 34 ans · Élève débutant</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="glass-card rounded-xl p-4"
                >
                  <div className="text-2xl mb-2">{b.icon}</div>
                  <p className="font-display text-base font-semibold mb-1">{b.title}</p>
                  <p className="font-body text-xs text-muted-foreground">{b.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
