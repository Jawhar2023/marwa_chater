import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, MessageCircle, Phone, Mail, MapPin, Send } from "lucide-react";

export default function BookingContact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" ref={ref} className="py-32 relative overflow-hidden">
      {/* Top CTA Banner */}
      <div
        className="relative py-20 mb-0"
        style={{
          background: "linear-gradient(135deg, hsl(43 80% 93%) 0%, hsl(40 50% 96%) 100%)",
          borderTop: "1px solid hsl(var(--gold) / 0.25)",
          borderBottom: "1px solid hsl(var(--gold) / 0.25)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "var(--gradient-glow)" }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-4">Commencez aujourd'hui</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
              Réservez votre place{" "}
              <span className="text-gold-gradient italic">dès aujourd'hui</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              Votre premier cours d'essai est entièrement gratuit. Sans engagement, sans pression —
              juste 45 minutes qui peuvent changer votre rapport à la musique.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Quick WhatsApp */}
              <a
                href="https://wa.me/15551234567?text=Bonjour%20Marwa%20!%20Je%20souhaite%20réserver%20un%20cours%20d'essai%20piano%20gratuit."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-5 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "white",
                  boxShadow: "0 8px 30px rgba(37, 211, 102, 0.3)",
                }}
              >
                <MessageCircle className="w-6 h-6" />
                Réserver via WhatsApp
              </a>

              {/* Schedule Call */}
              <a
                href="#contact"
                className="flex items-center justify-center gap-3 py-5 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-gold"
                style={{
                  background: "var(--gradient-gold)",
                  color: "hsl(0 0% 100%)",
                }}
              >
                <Calendar className="w-6 h-6" />
                🔥 Réserver un cours d'essai gratuit
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Contact Form + Info */}
      <div id="contact" className="max-w-7xl mx-auto px-6 pt-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <p className="section-label mb-4">Contact</p>
            <h3 className="font-display text-4xl font-bold mb-6">
              Nous avons hâte de{" "}
              <span className="text-gold-gradient italic">vous lire</span>
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-10">
              Questions sur nos programmes, envie de réserver un essai ou simplement en savoir plus —
              nous sommes là. Écrivez-nous comme vous préférez.
            </p>

            <div className="space-y-5">
              {[
                { icon: <Phone className="w-5 h-5" />, label: "Téléphone", value: "+33 (0)1 23 45 67 89" },
                { icon: <Mail className="w-5 h-5" />, label: "Email", value: "bonjour@grandpiano.com" },
                { icon: <MapPin className="w-5 h-5" />, label: "Studio", value: "123 rue de la Musique, Paris" },
                { icon: <Calendar className="w-5 h-5" />, label: "Horaires", value: "Lun–Sam, 9 h – 20 h" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "hsl(var(--gold) / 0.1)",
                      border: "1px solid hsl(var(--gold) / 0.3)",
                      color: "hsl(var(--gold))",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-body text-xs text-muted-foreground mb-0.5">{item.label}</p>
                    <p className="font-body text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center"
                style={{ border: "1px solid hsl(var(--gold) / 0.3)" }}
              >
                <div className="text-6xl mb-6">🎹</div>
                <h3 className="font-display text-3xl font-bold mb-3 text-gold-gradient">
                  Message envoyé !
                </h3>
                <p className="font-body text-muted-foreground">
                  Marwa vous recontactera sous 24 h pour planifier votre cours d'essai gratuit.
                  Nous avons hâte de vous rencontrer !
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 space-y-5"
                style={{ border: "1px solid hsl(var(--border))" }}
              >
                <h3 className="font-display text-2xl font-bold mb-2">Envoyer un message</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-xs text-muted-foreground mb-2 block">Votre nom</label>
                    <input
                      type="text"
                      required
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-3 rounded-xl font-body text-sm text-foreground transition-all duration-300 focus:outline-none"
                      style={{
                        background: "hsl(var(--input))",
                        border: "1px solid hsl(var(--border))",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                      onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="jean@email.com"
                      className="w-full px-4 py-3 rounded-xl font-body text-sm text-foreground transition-all duration-300 focus:outline-none"
                      style={{
                        background: "hsl(var(--input))",
                        border: "1px solid hsl(var(--border))",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                      onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs text-muted-foreground mb-2 block">Programme souhaité</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl font-body text-sm text-foreground transition-all duration-300 focus:outline-none appearance-none"
                    style={{
                      background: "hsl(var(--input))",
                      border: "1px solid hsl(var(--border))",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                    onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                  >
                    <option value="">Choisir un programme...</option>
                    <option>Piano débutant</option>
                    <option>Programme enfants</option>
                    <option>Coaching avancé</option>
                    <option>Je ne sais pas encore</option>
                  </select>
                </div>

                <div>
                  <label className="font-body text-xs text-muted-foreground mb-2 block">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Parlez-nous un peu de vous et de ce que vous aimeriez atteindre..."
                    className="w-full px-4 py-3 rounded-xl font-body text-sm text-foreground transition-all duration-300 focus:outline-none resize-none"
                    style={{
                      background: "hsl(var(--input))",
                      border: "1px solid hsl(var(--border))",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "hsl(var(--gold))")}
                    onBlur={(e) => (e.target.style.borderColor = "hsl(var(--border))")}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-gold"
                  style={{
                    background: "var(--gradient-gold)",
                    color: "hsl(0 0% 100%)",
                  }}
                >
                  <Send className="w-5 h-5" />
                  Envoyer et réserver un essai
                </button>

                <p className="text-center font-body text-xs text-muted-foreground">
                  Pas de spam. Réponse sous 24 h.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
