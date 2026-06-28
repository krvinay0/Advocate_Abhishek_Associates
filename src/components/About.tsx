import { getContent } from "@/lib/site";

export default async function About() {
  const { site } = await getContent();
  return (
    <section id="about" className="section-padding bg-[var(--background)]">
      <div className="container-narrow grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="gold-divider" />
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            {site.aboutHeading}
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">
            {site.aboutIntro}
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
              {site.aboutJurisdictionTitle}
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {site.aboutJurisdictionText}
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
              {site.aboutAreasTitle}
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {site.aboutAreasText}
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-sm shadow-sm sm:col-span-2">
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-16 h-16 rounded-full bg-[var(--primary)] text-[var(--accent-light)] flex items-center justify-center font-serif text-2xl">
                {site.aboutPrincipalInitials}
              </div>
              <div>
                <h3 className="font-serif text-xl text-[var(--primary)] mb-1">
                  {site.aboutPrincipalName}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                  {site.aboutPrincipalRole}
                </p>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  {site.aboutPrincipalBio}
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="bg-[var(--background)] p-3 rounded-sm">
                    <div className="text-xs text-[var(--muted)] uppercase tracking-wider">{site.aboutStat1Label}</div>
                    <div className="font-serif text-lg text-[var(--primary)]">{site.aboutStat1Value}</div>
                  </div>
                  <div className="bg-[var(--background)] p-3 rounded-sm">
                    <div className="text-xs text-[var(--muted)] uppercase tracking-wider">{site.aboutStat2Label}</div>
                    <div className="font-serif text-lg text-[var(--primary)]">{site.aboutStat2Value}</div>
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
