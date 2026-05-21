import { specialisations } from "@/lib/site";

const Icon = ({ name }: { name: string }) => {
  const common = "w-7 h-7";
  switch (name) {
    case "scales":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3v18M5 21h14M6 7h12M6 7l-3 8a4 4 0 008 0L8 7M18 7l-3 8a4 4 0 008 0l-3-8" strokeLinejoin="round" />
        </svg>
      );
    case "document":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6M9 13h6M9 17h6" />
        </svg>
      );
    case "briefcase":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />
        </svg>
      );
    case "shield":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
        </svg>
      );
    case "land":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 18l6-8 4 5 3-3 5 6M3 21h18" strokeLinejoin="round" />
        </svg>
      );
    case "gavel":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 5l5 5M11 8l5 5M3 21h12M9 15l-6 6M16 3l5 5-3 3-5-5z" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Practice() {
  return (
    <section id="practice" className="section-padding bg-white">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="gold-divider" />
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            Practice Areas
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">
            Comprehensive legal services delivered with rigour, clarity and a
            client-first approach across the trial and appellate courts.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialisations.map((item) => (
            <div
              key={item.title}
              className="group relative bg-[var(--background)] border border-[var(--border)] p-7 rounded-sm hover:border-[var(--accent)] transition-all duration-300 hover:shadow-md"
            >
              <div className="absolute top-0 left-0 w-0 h-1 bg-[var(--accent)] group-hover:w-full transition-all duration-500" />
              <div className="text-[var(--accent)] mb-5">
                <Icon name={item.icon} />
              </div>
              <h3 className="font-serif text-xl text-[var(--primary)] mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
