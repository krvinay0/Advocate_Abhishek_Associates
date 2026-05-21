import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="section-padding bg-[var(--background)]">
      <div className="container-narrow grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="gold-divider" />
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            About the Firm
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">
            Headed by Advocate Abhishek Kumar, the firm brings together a
            seasoned team of specialists with a combined experience of over
            five decades. Our practice spans matrimonial, civil, corporate,
            criminal, revenue and administrative law.
          </p>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-sm shadow-sm">
            <div className="w-10 h-10 mb-4 text-[var(--accent)]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinejoin="round" />
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-serif text-lg text-[var(--primary)] mb-2">
              Jurisdiction
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {site.jurisdiction} — appearing before trial courts as well as
              appellate proceedings at the High Court of Patna.
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-sm shadow-sm">
            <div className="w-10 h-10 mb-4 text-[var(--accent)]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-8 8-14a8 8 0 10-16 0c0 6 8 14 8 14z" strokeLinejoin="round" />
                <circle cx="12" cy="8" r="3" />
              </svg>
            </div>
            <h3 className="font-serif text-lg text-[var(--primary)] mb-2">
              Areas of Servicing
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {site.areas.join(", ")} — with offices and associated counsels
              available across all three regions.
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-sm shadow-sm sm:col-span-2">
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-16 h-16 rounded-full bg-[var(--primary)] text-[var(--accent-light)] flex items-center justify-center font-serif text-2xl">
                AK
              </div>
              <div>
                <h3 className="font-serif text-xl text-[var(--primary)] mb-1">
                  Advocate Abhishek Kumar
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                  Principal Advocate
                </p>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  Specialisation in Matrimonial, Civil, Corporate, Criminal,
                  Revenue and Administrative matters. Five years of focused
                  litigation experience.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="bg-[var(--background)] p-3 rounded-sm">
                    <div className="text-xs text-[var(--muted)] uppercase tracking-wider">Delhi Practice</div>
                    <div className="font-serif text-lg text-[var(--primary)]">2 Years</div>
                  </div>
                  <div className="bg-[var(--background)] p-3 rounded-sm">
                    <div className="text-xs text-[var(--muted)] uppercase tracking-wider">Gaya & Patna (District & High Court)</div>
                    <div className="font-serif text-lg text-[var(--primary)]">3 Years</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
