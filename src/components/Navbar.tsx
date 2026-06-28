"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Site } from "@/lib/site";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#practice", label: "Practice Areas" },
  { href: "/#team", label: "Team" },
  { href: "/#consultation", label: "Consultation" },
  { href: "/intake-form", label: "Intake Form" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar({ site }: { site: Site }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/95 backdrop-blur shadow-sm border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg shrink-0 transition-colors ${
              scrolled || open
                ? "bg-[var(--primary)] text-[var(--accent-light)]"
                : "bg-[var(--accent)] text-white"
            }`}
          >
            {site.brandInitial}
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`font-serif text-lg sm:text-xl tracking-tight transition-colors ${
                scrolled || open ? "text-[var(--primary)]" : "text-white"
              }`}
            >
              {site.brandLine1}
            </span>
            <span
              className={`text-[10px] sm:text-xs tracking-[0.25em] uppercase transition-colors ${
                scrolled || open ? "text-[var(--accent)]" : "text-[var(--accent-light)]"
              }`}
            >
              {site.brandLine2}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled || open
                  ? "text-[var(--foreground)] hover:text-[var(--accent)]"
                  : "text-white/90 hover:text-[var(--accent-light)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/appointment" className="btn-gold !py-2.5 !px-5 text-sm">
            Book Appointment
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          className={`lg:hidden p-2 transition-colors ${
            scrolled || open ? "text-[var(--primary)]" : "text-white"
          }`}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <>
                <path d="M3 6h18" strokeLinecap="round" />
                <path d="M3 12h18" strokeLinecap="round" />
                <path d="M3 18h18" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[var(--border)] bg-white">
          <div className="container-narrow py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] border-b border-[var(--border)] last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/appointment"
              onClick={() => setOpen(false)}
              className="btn-gold mt-3 text-center text-sm"
            >
              Book Appointment
            </Link>
            <a
              href={`tel:${site.phoneRaw}`}
              className="text-center text-sm text-[var(--muted)] mt-2"
            >
              Call: {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
