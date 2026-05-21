import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-24 overflow-hidden bg-[var(--primary)]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(184,150,74,0.18),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,182,117,0.12),_transparent_60%)]" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-narrow relative z-10 grid lg:grid-cols-12 gap-12 items-center py-20">
        <div className="lg:col-span-7 text-white">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-[var(--accent-light)] mb-6">
            <span className="w-8 h-px bg-[var(--accent)]" /> Established Legal Practice
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
            Trusted Counsel for{" "}
            <span className="text-[var(--accent-light)]">Criminal, Civil, Matrimonial, Corporate, Revenue & Administrative matters</span>{" "}
            Matters.
          </h1>
          <p className="text-lg text-white/75 max-w-xl mb-8 leading-relaxed">
            Advocate Abhishek Kumar & Associates represents clients at the District
            Court and the High Court of Patna — serving Gaya Ji, Aurangabad and
            Patna (Our Legal Services & Professional Network now extend across India) with a team of seasoned advocates.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="/appointment" className="btn-gold">
              Book an Appointment
            </Link>
            <a href={`tel:${site.phoneRaw}`} className="btn-outline bg-white/5 text-white border-white/30 hover:bg-white hover:text-[var(--primary)]">
              Call {site.phone}
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-md pt-8 border-t border-white/15">
            <div>
              <div className="font-serif text-3xl text-[var(--accent-light)]">5+</div>
              <div className="text-xs text-white/60 mt-1 uppercase tracking-wider">Yrs Practice</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-[var(--accent-light)]">6</div>
              <div className="text-xs text-white/60 mt-1 uppercase tracking-wider">Specialisations</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-[var(--accent-light)]">3</div>
              <div className="text-xs text-white/60 mt-1 uppercase tracking-wider">Cities Served</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-4 border border-[var(--accent)]/30 rounded-sm" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--accent-light)]">
                  <path d="M12 2v20M5 7l7-5 7 5M3 12l3 5h12l3-5M3 12h18" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent-light)]">Online Consultancy</div>
                  <div className="font-serif text-xl">Available on Google Meet</div>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed mb-6">
                Speak to our advocates from anywhere. Schedule a confidential
                video consultation and have your matter reviewed by experienced
                counsel.
              </p>
              <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/10">
                <span className="font-serif text-4xl text-[var(--accent-light)]">₹{site.consultationFee}</span>
                <span className="text-sm text-white/60">/ consultation</span>
              </div>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li className="flex gap-2"><span className="text-[var(--accent-light)]">✓</span> Online & in-office options</li>
                <li className="flex gap-2"><span className="text-[var(--accent-light)]">✓</span> Pay online for video meets</li>
                <li className="flex gap-2"><span className="text-[var(--accent-light)]">✓</span> Intake form before consultation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
