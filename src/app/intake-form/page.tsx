import type { Metadata } from "next";
import IntakeForm from "@/components/IntakeForm";
import { getContent } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    title: site.intakeMetaTitle,
    description: site.intakeMetaDescription,
  };
}

export default async function IntakeFormPage() {
  const { site, specialisations } = await getContent();
  return (
    <section className="pt-32 pb-20 bg-[var(--background)] min-h-screen">
      <div className="container-narrow">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="gold-divider" />
          <h1 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            {site.intakeHeading}
          </h1>
          <p className="text-[var(--muted)] leading-relaxed">
            {site.intakeIntro}
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white border border-[var(--border)] rounded-sm p-6 sm:p-10">
          <IntakeForm site={site} specialisations={specialisations} />
        </div>

        <div className="max-w-3xl mx-auto mt-8 text-center text-sm text-[var(--muted)]">
          Trouble submitting? WhatsApp the filled form PDF to{" "}
          <a
            href={`https://wa.me/91${site.whatsapp}`}
            className="text-[var(--accent)] hover:underline"
            target="_blank"
            rel="noopener"
          >
            {site.phone}
          </a>{" "}
          or email{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-[var(--accent)] hover:underline break-all"
          >
            {site.email}
          </a>
          .
        </div>
      </div>
    </section>
  );
}
