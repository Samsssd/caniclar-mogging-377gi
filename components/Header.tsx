"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sun, Thermometer, Menu, X, Droplets, ChevronRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/conseils", label: "Conseils" },
  { href: "/articles", label: "Articles" },
];

const TICKER_ITEMS = [
  "Hydratez-vous régulièrement, même sans soif",
  "Évitez de sortir aux heures les plus chaudes (11h–17h)",
  "Fermez volets et fenêtres en journée",
  "Pensez à donner des nouvelles à vos proches âgés",
  "Mouillez le corps plusieurs fois par jour",
  "Repérez les lieux climatisés près de chez vous",
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + close on route change
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* Heat ticker bar */}
      <div className="relative overflow-hidden bg-night text-sun-100">
        <div className="flex whitespace-nowrap py-1.5 text-[11px] font-medium tracking-wide uppercase">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
              <span key={i} className="flex items-center gap-2">
                <Thermometer className="h-3 w-3 text-sun-400" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "glass shadow-[0_8px_30px_-12px_rgba(127,48,16,0.25)]"
            : "bg-paper/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="relative flex h-10 w-10 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-sun-400 to-ember opacity-90 transition-transform duration-500 group-hover:scale-110" />
              <Sun className="relative h-5 w-5 text-paper animate-spin-slow" strokeWidth={2.5} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-tight text-ink">
                Caniclar
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-sun-600">
                Mogging
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-sun-700"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-sun-500 to-ember" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + vigilance */}
          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-2 rounded-full bg-sun-50 px-3 py-1.5 ring-1 ring-sun-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-sun-500" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sun-600" />
              </span>
              <span className="text-xs font-semibold text-sun-800">
                Vigilance active
              </span>
            </div>
            <Link
              href="/conseils"
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-all hover:bg-sun-700 hover:shadow-lg hover:shadow-sun-500/30"
            >
              <Droplets className="h-4 w-4 text-cool-400 transition-transform group-hover:scale-110" />
              Se protéger
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sand-100 text-ink transition-colors hover:bg-sand-200 md:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-night/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <nav
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-paper px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
            <Thermometer className="h-3.5 w-3.5 text-sun-500" />
            Navigation
          </div>
          <div className="h-px bg-sand-200" />
          <ul className="mt-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium transition-colors ${
                      active
                        ? "bg-sun-50 text-sun-700"
                        : "text-ink hover:bg-sand-100"
                    }`}
                  >
                    {link.label}
                    <ChevronRight
                      className={`h-5 w-5 transition-transform ${
                        active ? "text-sun-500" : "text-ink-faint"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto space-y-4">
            <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-sun-50 to-sand-100 px-4 py-3 ring-1 ring-sun-200">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-sun-500" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sun-600" />
              </span>
              <span className="text-sm font-semibold text-sun-800">
                Vigilance canicule active
              </span>
            </div>
            <p className="text-xs text-ink-faint">
              Caniclar Mogging · Prévention &amp; information
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
