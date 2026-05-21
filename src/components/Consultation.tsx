import Link from "next/link";
import { site } from "@/lib/site";

export default function Consultation() {
  return (
    <section id="consultation" className="section-padding bg-[var(--primary)] text-white">
      <div className="container-narrow grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="inline-block w-16 h-px bg-[var(--accent)] mb-5" />
          <h2 className="font-serif text-3xl sm:text-4xl mb-4">
            Consultation & Appointment
          </h2>
          <p className="text-white/75 leading-relaxed mb-8">
            Choose between in-person discussions at our chamber or a private
            video consultation over Google Meet — whichever suits you best.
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
                Online
              </span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--accent-light)]">
                <rect x="2" y="6" width="14" height="12" rx="2" />
                <path d="M22 8l-6 4 6 4V8z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl mb-3">Video Consultation</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              Confidential session over Google Meet. Convenient for clients
              outside Bihar or with restricted travel.
            </p>
            <div className="text-3xl font-serif text-[var(--accent-light)] mb-1">
              ₹{site.consultationFee}
            </div>
            <div className="text-xs text-white/60">
              Paid online before the meeting
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80 border-t border-white/10 pt-5">
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> Intake form required prior</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> Google Meet link shared on WhatsApp</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> Available 6 days a week</li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-sm p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs tracking-[0.25em] uppercase text-[var(--accent-light)]">
                In-Office
              </span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--accent-light)]">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="font-serif text-xl mb-3">Office Consultation</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              Meet our advocates at the chamber for a face-to-face discussion
              with the documents in hand.
            </p>
            <div className="text-3xl font-serif text-[var(--accent-light)] mb-1">
              ₹{site.consultationFee}
            </div>
            <div className="text-xs text-white/60">
              Payable on arrival at the office
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80 border-t border-white/10 pt-5">
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> Bring relevant documents</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> Walk-in or pre-booked slots</li>
              <li className="flex gap-2"><span className="text-[var(--accent-light)]">›</span> Office address on Google Maps</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
