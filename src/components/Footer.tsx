import { Music, Instagram, Facebook, Youtube, Twitter } from "lucide-react";

const socials = [
  { icon: <Instagram className="w-4 h-4" />, href: "#" },
  { icon: <Facebook className="w-4 h-4" />, href: "#" },
  { icon: <Youtube className="w-4 h-4" />, href: "#" },
  { icon: <Twitter className="w-4 h-4" />, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t py-16 bg-card" style={{ borderColor: "hsl(var(--border))" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                <Music className="w-4 h-4" style={{ color: "hsl(var(--piano-black))" }} />
              </div>
              <span className="font-display text-xl">
                Grand<span className="text-gold-gradient">Piano</span>
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs">
              Transformer les amoureux de la musique en pianistes grâce à des cours personnalisés 
              et enrichissants, vécus comme une expérience artistique.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-9 h-9 glass-card rounded-full flex items-center justify-center transition-all hover:border-gold hover:text-gold"
                  style={{ border: "1px solid hsl(var(--border))", color: "hsl(var(--muted-foreground))" }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm font-semibold mb-4 text-foreground">Programmes</h4>
            <ul className="space-y-2">
              {["Piano débutant", "Programme enfants", "Coaching avancé", "Cours d'essai"].map((l) => (
                <li key={l}>
                  <a href="#programs" className="font-body text-sm text-muted-foreground hover:text-gold transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold mb-4 text-foreground">École</h4>
            <ul className="space-y-2">
              {["À propos de Marwa", "Témoignages", "FAQ", "Contact"].map((l) => (
                <li key={l}>
                  <a href="#" className="font-body text-sm text-muted-foreground hover:text-gold transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="gold-line mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © 2025 Académie GrandPiano. Tous droits réservés.
          </p>
          <p className="font-body text-xs text-muted-foreground">
            Créé avec ♪ pour les amoureux de la musique
          </p>
        </div>
      </div>
    </footer>
  );
}
