import Link from "next/link";
import { Sun, Thermometer, Droplets, Shield, Phone, Mail } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Navigation",
    links: [
      { href: "/", label: "Accueil" },
      { href: "/conseils", label: "Conseils" },
      { href: "/articles", label: "Articles" },
    ],
  },
  {
    title: "Numéros utiles",
    links: [
      { href: "tel:15", label: "SAMU · 15" },
      { href: "tel:112", label: "Urgences européennes · 112" },
      { href: "tel:0800066666", label: "Canicule Info Service · 0 800 06 66 66" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-night text-sand-100">
      {/* Top heat band */}
      <div className="h-1.5 w-full bg-gradient-to-r from-sun-500 via-ember to-ember-deep" />

      <div className="relative grain">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-5">
              <Link href="/" className="flex items-center gap-2.5">
                <span className="relative flex h-10 w-10 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-gradient-to-br from-sun-400 to-ember" />
                  <Sun className="relative h-5 w-5 text-paper" strokeWidth={2.5} />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-xl font-semibold tracking-tight text-paper">
                    Caniclar
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-sun-400">
                    Mogging
                  </span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200/70">
                Plateforme indépendante d&apos;information et de prévention
                contre les canicules. Notre mission : protéger les personnes
                vulnérables et diffuser les bons réflexes face à la chaleur
                extrême.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-sand-100 ring-1 ring-white/10">
                  <Shield className="h-3.5 w-3.5 text-cool-400" />
                  Santé publique
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-sand-100 ring-1 ring-white/10">
                  <Droplets className="h-3.5 w-3.5 text-cool-400" />
                  Prévention
                </span>
              </div>
            </div>

            {/* Link columns */}
            {FOOTER_LINKS.map((col) => (
              <div key={col.title} className="lg:col-span-3">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sun-400">
                  <Thermometer className="h-3.5 w-3.5" />
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-sand-200/80 transition-colors hover:text-paper"
                      >
                        <span className="h-px w-0 bg-sun-400 transition-all duration-300 group-hover:w-3" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact column */}
            <div className="lg:col-span-1">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-sun-400">
                Contact
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="tel:15"
                    className="flex items-center gap-2 text-sm text-sand-200/80 transition-colors hover:text-paper"
                  >
                    <Phone className="h-4 w-4 text-cool-400" />
                    15
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@caniclar.fr"
                    className="flex items-center gap-2 text-sm text-sand-200/80 transition-colors hover:text-paper"
                  >
                    <Mail className="h-4 w-4 text-cool-400" />
                    Écrire
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-sand-200/60">
              © {new Date().getFullYear()} Caniclar Mogging. Site d&apos;information,
              ne remplace pas un avis médical.
            </p>
            <p className="text-xs text-sand-200/50">
              En cas de malaise, composez immédiatement le{" "}
              <span className="font-semibold text-sun-400">15</span>.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
