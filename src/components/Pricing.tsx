import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "49 €",
    per: "/ mois",
    tagline: "Idéal pour commencer",
    featured: false,
    includes: [
      "2 cours de 45 min par mois",
      "Programme débutant inclus",
      "Support WhatsApp",
      "Enregistrements des séances",
    ],
    cta: "Choisir Starter",
  },
  {
    name: "Pro",
    price: "149 €",
    per: "/ mois",
    tagline: "Le choix de la plupart des élèves",
    featured: true,
    includes: [
      "8 cours de 45 min par mois",
      "Parcours personnalisé",
      "Enregistrements vidéo des cours",
      "Accès à la bibliothèque de partitions",
      "Priorité de planning",
      "Bilan de progression mensuel",
    ],
    cta: "Choisir Pro",
  },
  {
    name: "Elite",
    price: "299 €",
    per: "/ mois",
    tagline: "Pour les musiciens exigeants",
    featured: false,
    includes: [
      "Cours illimités (jusqu'à 16/mois)",
      "Coaching théorie et composition",
      "Préparation examens et concours",
      "Session en studio d'enregistrement",
      "Support 24h/24",
      "Vidéos de retour sur vos prestations",
    ],
    cta: "Choisir Elite",
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={ref} className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, hsl(45 30% 97%) 0%, hsl(40 25% 93%) 50%, hsl(45 30% 97%) 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-6"
        >
          <p className="section-label mb-4">Investissez en vous</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            Tarifs{" "}
            <span className="text-gold-gradient italic">simples et transparents</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Pas de frais cachés. Résiliation à tout moment. Satisfaction garantie.
          </p>
        </motion.div>

        {/* Guarantee banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12"
        >
          <span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium"
            style={{
              background: "hsl(var(--gold) / 0.1)",
              border: "1px solid hsl(var(--gold) / 0.3)",
              color: "hsl(var(--gold))",
            }}
          >
            <Zap className="w-4 h-4" />
            ✅ Satisfaction garantie ou premier cours offert
          </span>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative rounded-2xl p-8 transition-all duration-500"
              style={{
                background: plan.featured
                  ? "linear-gradient(160deg, hsl(43 90% 96%) 0%, hsl(40 60% 92%) 100%)"
                  : "hsl(var(--card))",
                border: plan.featured
                  ? "1.5px solid hsl(var(--gold) / 0.6)"
                  : "1px solid hsl(var(--border))",
                boxShadow: plan.featured ? "0 8px 40px hsl(38 72% 48% / 0.15)" : "var(--shadow-card)",
                transform: plan.featured ? "scale(1.04)" : "scale(1)",
              }}
            >
              {plan.featured && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                  style={{
                    background: "var(--gradient-gold)",
                    color: "hsl(var(--piano-black))",
                  }}
                >
                  ⭐ Recommandé
                </div>
              )}

              <p className="font-body text-sm text-muted-foreground mb-1">{plan.tagline}</p>
              <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display text-5xl font-bold text-gold-gradient">{plan.price}</span>
                <span className="font-body text-muted-foreground">{plan.per}</span>
              </div>

              <div className="gold-line mb-6" />

              <ul className="space-y-3 mb-8">
                {plan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "hsl(var(--gold))" }}
                    />
                    <span className="font-body text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className="flex items-center justify-center w-full py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
                style={
                  plan.featured
                    ? {
                        background: "var(--gradient-gold)",
                        color: "hsl(0 0% 100%)",
                        boxShadow: "var(--shadow-gold)",
                      }
                    : {
                        border: "1px solid hsl(var(--gold) / 0.4)",
                        color: "hsl(var(--gold))",
                      }
                }
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center font-body text-sm text-muted-foreground mt-8"
        >
          Vous hésitez ? Réservez d'abord un appel de 15 min gratuit →{" "}
          <a href="#contact" className="text-gold hover:underline">Nous contacter</a>
        </motion.p>
      </div>
    </section>
  );
}
