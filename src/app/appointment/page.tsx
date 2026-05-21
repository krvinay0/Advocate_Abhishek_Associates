import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment | Advocate Abhishek & Associates",
  description:
    "Schedule an in-office or online (Google Meet) consultation with Advocate Abhishek & Associates. Consultation fee ₹1100.",
};

export default function AppointmentPage() {
  return (
    <section className="pt-32 pb-20 bg-[var(--background)] min-h-screen">
      <div className="container-narrow grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="gold-divider" />
          <h1 className="font-serif text-3xl sm:text-4xl text-[var(--primary)] mb-4">
            Book Your Consultation
          </h1>
          <p className="text-[var(--muted)] leading-relaxed mb-8">
            Choose a mode that suits you. After submission, our team will
            confirm the slot over WhatsApp and share the payment link (for
            online consultations) or the office address.
          </p>

          <div className="bg-white border border-[var(--border)] p-6 rounded-sm space-y-4">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Fee</div>
              <div className="font-serif text-2xl text-[var(--primary)]">
                ₹{site.consultationFee}
              </div>
              <div className="text-sm text-[var(--muted)]">
                Same fee for online and offline. Online: pay before the Meet.
                Offline: pay at the office.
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
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>
  );
}
