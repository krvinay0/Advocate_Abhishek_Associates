import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[var(--primary-dark)] text-white/80 mt-auto">
      <div className="container-narrow py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-full bg-[var(--accent)] text-[var(--primary-dark)] flex items-center justify-center font-serif text-lg">
              A
            </span>
            <div>
              <div className="font-serif text-lg text-white">
                Advocate Abhishek
              </div>
              <div className="text-[10px] tracking-[0.25em] text-[var(--accent-light)] uppercase">
                & Associates
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Serving clients with integrity and diligence across Gaya Ji,
            Aurangabad and Patna — at the District Court and the High Court of
            Patna.
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#about" className="hover:text-[var(--accent-light)]">About</Link></li>
            <li><Link href="/#practice" className="hover:text-[var(--accent-light)]">Practice Areas</Link></li>
            <li><Link href="/#team" className="hover:text-[var(--accent-light)]">Our Team</Link></li>
            <li><Link href="/#consultation" className="hover:text-[var(--accent-light)]">Consultation</Link></li>
            <li><Link href="/intake-form" className="hover:text-[var(--accent-light)]">Client Intake Form</Link></li>
            <li><Link href="/appointment" className="hover:text-[var(--accent-light)]">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Get in Touch
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phoneRaw}`} className="hover:text-[var(--accent-light)]">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[var(--accent-light)] break-all">
                {site.email}
              </a>
            </li>
            <li className="pt-2 text-white/60">
              Jurisdiction: {site.jurisdiction}
            </li>
            <li className="text-white/60">
              Areas: {site.areas.join(", ")}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-narrow py-5 text-xs text-white/50 flex flex-col sm:flex-row gap-2 justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>
            Information on this site is for general purposes only and does not
            constitute legal advice.
          </span>
        </div>
      </div>
    </footer>
  );
}
