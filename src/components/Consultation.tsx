import Link from "next/link";
import { getContent } from "@/lib/site";

export default async function Consultation() {
  const { site } = await getContent();
  return (
    <section id="consultation" className="section-padding bg-[var(--primary)] text-white">
      <div className="container-narrow grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="inline-block w-16 h-px bg-[var(--accent)] mb-5" />
          <h2 className="font-serif text-3xl sm:text-4xl mb-4">
            {site.consultHeading}
          </h2>
          <p className="text-white/75 leading-relaxed mb-8">
            {site.consultIntro}
          </p>

          <div className="space-y-3">
            <Link href="/appointment" className="btn-gold block text-center">
              Book Appointment
            </Link>
            <Link
              href="/intake-form"
              className="btn-outline block text-center bg-white/5 text-white border-white/30 hover:bg-white hover:text-[var(--primary)]"
            >
              Fill Client Intake Form
            </Link>
            <a
              href={`https://wa.me/91${site.whatsapp}`}
              target="_blank"
              rel="noopener"
              className="block text-center py-3 text-sm text-[var(--accent-light)] hover:text-white"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          <div className="bg-white/5 border border-white/10 rounded-sm p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs tracking-[0.25em] uppercase text-[var(--accent-light)]">
                {site.consultOnlineKicker}
              </span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--accent-light)]">
                <rect x="2" y="6" width="14" height="12" rx="2" />
                <path d="M22 8l-6 4 6 4V8z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl mb-3">{site.consultOnlineTitle}</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              {site.consultOnlineText}
            </p>
            <div className="text-3xl font-serif text-[var(--accent-light)] mb-1">
              ₹{site.consultationFee}
            </div>
            <div className="text-xs text-white/60">
              {site.consultOnlineNote}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80 border-t border-white/10 pt-5">
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> {site.consultOnlineBullet1}</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> {site.consultOnlineBullet2}</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> {site.consultOnlineBullet3}</li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-sm p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs tracking-[0.25em] uppercase text-[var(--accent-light)]">
                {site.consultOfficeKicker}
              </span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--accent-light)]">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="font-serif text-xl mb-3">{site.consultOfficeTitle}</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              {site.consultOfficeText}
            </p>
            <div className="text-3xl font-serif text-[var(--accent-light)] mb-1">
              ₹{site.consultationFee}
            </div>
            <div className="text-xs text-white/60">
              {site.consultOfficeNote}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80 border-t border-white/10 pt-5">
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> {site.consultOfficeBullet1}</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> {site.consultOfficeBullet2}</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> {site.consultOfficeBullet3}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
