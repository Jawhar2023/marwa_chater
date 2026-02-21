import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Suis-je trop âgé pour commencer le piano ?",
    a: "Absolument pas. Nous avons des élèves qui commencent à 50, 60 ou 70 ans. Le cerveau garde une plasticité remarquable. Beaucoup d'adultes apprennent même plus vite que les enfants grâce à leur motivation. L'âge n'est jamais un obstacle — l'intention, si.",
  },
  {
    q: "Faut-il des bases musicales pour commencer ?",
    a: "Aucune. Notre programme débutant est conçu pour les vrais débutants. On part des bases : posture, position des mains, les touches — et on construit pas à pas.",
  },
  {
    q: "En combien de temps peut-on jouer un vrai morceau ?",
    a: "La plupart de nos débutants jouent leur premier morceau complet dans les 30 premiers jours. Les mélodies simples viennent vite avec un peu de régularité. Les pièces classiques plus complexes prennent des mois — mais vous jouerez toujours de la musique, pas que des exercices.",
  },
  {
    q: "Les cours sont-ils en ligne ou en présentiel ?",
    a: "Les deux ! Nous proposons des cours en studio et en visio. Les cours en ligne sont tout aussi efficaces et permettent d'apprendre avec Marwa partout dans le monde. Il vous faut un piano ou un clavier et une connexion stable.",
  },
  {
    q: "Combien de temps faut-il s'entraîner ?",
    a: "Même 15–20 minutes par jour font une vraie différence. La régularité compte plus que l'intensité. Nous vous aidons à mettre en place une routine réaliste — parent occupé, actif ou étudiant.",
  },
  {
    q: "Et si je ne suis pas satisfait des cours ?",
    a: "Votre satisfaction est prioritaire. Si après le premier cours vous sentez que ce n'est pas pour vous, nous remboursons le cours — sans discussion. Nous préférons gagner votre confiance que garder votre argent.",
  },
  {
    q: "Proposez-vous des cours pour enfants ?",
    a: "Oui ! Notre programme enfants s'adresse aux 5–14 ans. Nous utilisons des méthodes adaptées : jeux, histoires, défis. Les enfants qui commencent tôt développent une intuition musicale qui dure toute la vie.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="glass-card rounded-2xl overflow-hidden"
      style={{ border: "1px solid hsl(var(--border))" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-muted/50"
      >
        <span className="font-display text-lg font-medium text-foreground pr-4">{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5" style={{ color: "hsl(var(--gold))" }} />
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ overflow: "hidden" }}
      >
        <div className="px-6 pb-6">
          <div className="gold-line mb-4" />
          <p className="font-body text-muted-foreground leading-relaxed">{a}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" ref={ref} className="py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Des questions ?</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            Nous avons les{" "}
            <span className="text-gold-gradient italic">réponses</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Toutes vos questions, nous les avons déjà entendues. Voici l'essentiel.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="font-body text-muted-foreground mb-4">Encore des questions ?</p>
          <a
            href="#contact"
            className="inline-flex px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-gold hover:scale-105"
            style={{
              background: "var(--gradient-gold)",
              color: "hsl(0 0% 100%)",
            }}
          >
            Nous écrire directement
          </a>
        </motion.div>
      </div>
    </section>
  );
}
