import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[var(--background)]">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="gold-divider" />
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            Visit or Reach Out
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">
            For appointments, queries or document submission — contact us using
            the details below or visit our main office.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[var(--border)] p-6 rounded-sm flex gap-4">
              <div className="shrink-0 w-12 h-12 rounded-full bg-[var(--primary)] text-[var(--accent-light)] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Mobile</div>
                <a href={`tel:${site.phoneRaw}`} className="font-serif text-xl text-[var(--primary)] hover:text-[var(--accent)]">
                  {site.phone}
                </a>
                <div className="text-sm text-[var(--muted)] mt-1">
                  WhatsApp available on the same number
                </div>
              </div>
            </div>

            <div className="bg-white border border-[var(--border)] p-6 rounded-sm flex gap-4">
              <div className="shrink-0 w-12 h-12 rounded-full bg-[var(--primary)] text-[var(--accent-light)] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Email</div>
                <a href={`mailto:${site.email}`} className="font-serif text-lg text-[var(--primary)] hover:text-[var(--accent)] break-all">
                  {site.email}
                </a>
              </div>
            </div>

            <div className="bg-white border border-[var(--border)] p-6 rounded-sm flex gap-4">
              <div className="shrink-0 w-12 h-12 rounded-full bg-[var(--primary)] text-[var(--accent-light)] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-8 8-14a8 8 0 10-16 0c0 6 8 14 8 14z" strokeLinejoin="round" />
                  <circle cx="12" cy="8" r="3" />
                </svg>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Main Office</div>
                <div className="font-serif text-lg text-[var(--primary)]">
                  Chamber near Civil Court, Gaya Ji, Bihar
                </div>
                <a
                  href={site.mapDirectionUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-block text-sm text-[var(--accent)] hover:underline mt-2"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            <div className="bg-[var(--primary)] text-white p-6 rounded-sm">
              <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent-light)] mb-2">
                Office Hours
              </div>
              <div className="font-serif text-lg">Mon – Sat: 10:00 AM – 7:00 PM</div>
              <div className="text-sm text-white/70">Sunday: By appointment</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[var(--border)] p-2 rounded-sm h-full min-h-[420px]">
              <iframe
                src={site.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 420 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
                className="rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
