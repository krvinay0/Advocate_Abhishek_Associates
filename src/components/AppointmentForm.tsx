"use client";

import { useState } from "react";
import type { Site, Specialisation } from "@/lib/site";

type Mode = "online" | "office";

export default function AppointmentForm({
  site,
  specialisations,
}: {
  site: Site;
  specialisations: Specialisation[];
}) {
  const [mode, setMode] = useState<Mode>("online");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const lines = [
      `*Appointment Request — ${site.name}*`,
      "",
      `*Mode:* ${mode === "online" ? "Online (Google Meet)" : "In-Office"}`,
      `*Name:* ${data.get("name")}`,
      `*Phone:* ${data.get("phone")}`,
      `*Email:* ${data.get("email")}`,
      `*City:* ${data.get("city")}`,
      `*Matter:* ${data.get("matter")}`,
      `*Preferred Date:* ${data.get("date")}`,
      `*Preferred Time:* ${data.get("time")}`,
      "",
      `*Brief description:*`,
      String(data.get("description") || ""),
    ];

    const text = encodeURIComponent(lines.join("\n"));
    const url = `https://wa.me/91${site.whatsapp}?text=${text}`;
    window.open(url, "_blank");
    setSubmitted(true);
    form.reset();
  };

  const fieldCls =
    "w-full bg-white border border-[var(--border)] rounded-sm px-4 py-2.5 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20 transition";
  const labelCls =
    "block text-xs font-medium uppercase tracking-[0.15em] text-[var(--muted)] mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <div className={labelCls}>Mode of consultation</div>
        <div className="grid grid-cols-2 gap-3">
          {(["online", "office"] as Mode[]).map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-3 text-sm border rounded-sm transition ${
                mode === m
                  ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                  : "bg-white text-[var(--primary)] border-[var(--border)] hover:border-[var(--primary)]"
              }`}
            >
              {m === "online" ? "Online — Google Meet" : "In-Office"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls} htmlFor="name">Full name</label>
          <input id="name" name="name" required className={fieldCls} placeholder="As per ID" />
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" required type="tel" className={fieldCls} placeholder="10-digit mobile" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className={fieldCls} placeholder="you@example.com" />
        </div>
        <div>
          <label className={labelCls} htmlFor="city">City</label>
          <input id="city" name="city" className={fieldCls} placeholder="Gaya / Patna / Aurangabad / Other" />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="matter">Nature of matter</label>
        <select id="matter" name="matter" required className={fieldCls} defaultValue="">
          <option value="" disabled>Select a category</option>
          {specialisations.map((s) => (
            <option key={s.title} value={s.title}>{s.title}</option>
          ))}
          <option value="Other / Not sure">Other / Not sure</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls} htmlFor="date">Preferred date</label>
          <input id="date" name="date" type="date" required className={fieldCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="time">Preferred time</label>
          <input id="time" name="time" type="time" required className={fieldCls} />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="description">Brief description (optional)</label>
        <textarea id="description" name="description" rows={4} className={fieldCls} placeholder="Anything that helps us prepare for the consultation" />
      </div>

      <div className="bg-[var(--background)] border border-[var(--border)] rounded-sm p-4 text-xs text-[var(--muted)] leading-relaxed">
        On submission, the details open in WhatsApp addressed to our office. We
        will confirm the slot and (for online mode) share the payment link and
        Google Meet invite.
      </div>

      <button type="submit" className="btn-primary w-full text-base">
        Send Appointment Request via WhatsApp
      </button>

      {submitted && (
        <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-sm p-3">
          Request prepared. WhatsApp should have opened in a new tab. If it did
          not, please call us at {site.phone}.
        </p>
      )}
    </form>
  );
}
