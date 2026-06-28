import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import { getContent } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    title: site.apptMetaTitle,
    description: site.apptMetaDescription,
  };
}

export default async function AppointmentPage() {
  const { site, specialisations } = await getContent();
  return (
    <section className="pt-32 pb-20 bg-[var(--background)] min-h-screen">
      <div className="container-narrow grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="gold-divider" />
          <h1 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            {site.apptHeading}
          </h1>
          <p className="text-[var(--muted)] leading-relaxed mb-8">
            {site.apptIntro}
          </p>

          <div className="bg-white border border-[var(--border)] p-6 rounded-sm space-y-4">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Fee</div>
              <div className="font-serif text-2xl text-[var(--primary)]">
                ₹{site.consultationFee}
              </div>
              <div className="text-sm text-[var(--muted)]">
                {site.apptFeeNote}
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-4">
              <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Need to talk now?</div>
              <a href={`tel:${site.phoneRaw}`} className="font-serif text-lg text-[var(--primary)] hover:text-[var(--accent)]">
                {site.phone}
              </a>
              <div>
                <a
                  href={`https://wa.me/91${site.whatsapp}`}
                  target="_blank"
                  rel="noopener"
                  className="text-sm text-[var(--accent)] hover:underline"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
              For online consultations, please also fill the{" "}
              <a href="/intake-form" className="text-[var(--accent)] hover:underline">
                Client Intake Form
              </a>{" "}
              before your scheduled time.
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white border border-[var(--border)] rounded-sm p-6 sm:p-8">
            <AppointmentForm site={site} specialisations={specialisations} />
          </div>
        </div>
      </div>
    </section>
  );
}
