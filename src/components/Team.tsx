import { associates, supportStaff } from "@/lib/site";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Team() {
  return (
    <section id="team" className="section-padding bg-[var(--background)]">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="gold-divider" />
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            Our Associates
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">
            A team of senior counsels and dedicated associates with a combined
            experience spanning decades across criminal, civil and administrative
            practice.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {associates.map((member, idx) => (
            <div
              key={member.name}
              className="bg-white border border-[var(--border)] rounded-sm overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,150,74,0.18),transparent_70%)]" />
                <span className="font-serif text-5xl text-[var(--accent-light)] relative">
                  {initials(member.name)}
                </span>
                <span className="absolute top-3 left-3 text-[10px] tracking-[0.25em] text-white/40 uppercase">
                  0{idx + 1}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg text-[var(--primary)] mb-1">
                  {member.name}
                </h3>
                <div className="text-xs uppercase tracking-[0.15em] text-[var(--accent)] mb-3">
                  {member.experience} Experience
                </div>
                <p className="text-sm text-[var(--muted)] leading-snug">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[var(--border)] rounded-sm p-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <span className="gold-divider" />
              <h3 className="font-serif text-2xl text-[var(--primary)]">
                Case Management & Support Staff
              </h3>
              <p className="text-sm text-[var(--muted)] mt-3">
                Our advocate clerks coordinate filings, hearings and client
                communications across the courts we appear in.
              </p>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-3 gap-4">
              {supportStaff.map((s) => (
                <div
                  key={s.name}
                  className="border-l-2 border-[var(--accent)] pl-4 py-2"
                >
                  <div className="font-serif text-lg text-[var(--primary)]">{s.name}</div>
                  <div className="text-xs uppercase tracking-wider text-[var(--muted)] mt-1">
                    {s.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
