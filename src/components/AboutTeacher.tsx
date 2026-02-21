import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import teacherImg from "@/assets/7.png";
import { Award, BookOpen, Heart, Music2 } from "lucide-react";

const achievements = [
  { icon: <Music2 className="w-5 h-5" />, label: "15+ ans d'enseignement" },
  { icon: <Award className="w-5 h-5" />, label: "Certifiée Conservatoire royal" },
  { icon: <BookOpen className="w-5 h-5" />, label: "500+ élèves diplômés" },
  { icon: <Heart className="w-5 h-5" />, label: "Passionnée pour chaque élève" },
];

export default function AboutTeacher() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(43 74% 60% / 0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={teacherImg}
              alt="Professeure de piano"
              className="w-full h-[600px] object-cover object-top"
            />
            {/* Overlay gradient */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, hsl(40 25% 93% / 0.8) 0%, transparent 50%)" }}
            />
          </div>

          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute bottom-6 left-6 right-6 glass-card rounded-xl p-5"
          >
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: "500+", label: "Élèves" },
                { value: "15", label: "Ans d'exp." },
                { value: "98%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-gold-gradient">{stat.value}</p>
                  <p className="font-body text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Gold border accent */}
          <div
            className="absolute -top-3 -left-3 w-24 h-24 rounded-tl-2xl pointer-events-none"
            style={{ border: "2px solid hsl(var(--gold) / 0.4)", borderRight: "none", borderBottom: "none" }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          <p className="section-label mb-4">Votre professeure</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
            Marwa Chater,{" "}
            <span className="text-gold-gradient italic">pianiste</span>
          </h2>

          <div className="gold-line mb-8" />

          <p className="font-body text-lg text-muted-foreground leading-relaxed mb-6">
            Je me souviens encore de la première fois où je me suis assise au piano à six ans. Les touches
            étaient comme un langage secret que je voulais parler. Après 15 ans de concert et d'enseignement,
            j'ai consacré ma vie à aider les autres à découvrir cette même magie.
          </p>
          <p className="font-body text-base text-muted-foreground leading-relaxed mb-10">
            Mon approche ne se limite pas aux exercices et à la théorie. Je crois que la musique se{" "}
            <em className="text-foreground">ressent avant de se comprendre</em>. Que vous ayez 7 ou 70 ans,
            que vous soyez débutant ou que vous repreniez le piano, je vous accueille où vous en êtes —
            pour vous emmener ailleurs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 glass-card p-4 rounded-xl"
              >
                <div className="text-gold">{item.icon}</div>
                <span className="font-body text-sm text-foreground">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <a
            href="#booking"
          className="inline-flex px-8 py-4 rounded-full bg-gradient-gold font-semibold text-base transition-all duration-300 hover:shadow-gold hover:scale-105"
            style={{ color: "hsl(0 0% 100%)" }}
          >
            Réserver un cours avec Marwa
          </a>
        </motion.div>
      </div>
    </section>
  );
}
