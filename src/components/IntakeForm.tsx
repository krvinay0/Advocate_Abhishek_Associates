"use client";

import { useState } from "react";
import type { Site, Specialisation } from "@/lib/site";

export default function IntakeForm({
  site,
  specialisations,
}: {
  site: Site;
  specialisations: Specialisation[];
}) {
  const [submitted, setSubmitted] = useState(false);

  const fieldCls =
    "w-full bg-white border border-[var(--border)] rounded-sm px-4 py-2.5 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/20 transition";
  const labelCls =
    "block text-xs font-medium uppercase tracking-[0.15em] text-[var(--muted)] mb-2";
  const sectionTitle =
    "font-serif text-xl text-[var(--primary)] mb-1";
  const sectionSubtitle =
    "text-sm text-[var(--muted)] mb-5";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const entries: string[] = [`*Client Intake — ${site.name}*`, ""];

    const groups: Array<[string, string[]]> = [
      [
        "Personal",
        [
          "fullName",
          "fatherSpouse",
          "dob",
          "gender",
          "occupation",
          "phone",
          "altPhone",
          "email",
          "address",
        ],
      ],
      [
        "Identification",
        ["aadhaar", "pan", "idType"],
      ],
      [
        "Matter",
        [
          "matterCategory",
          "opposite",
          "caseStatus",
          "court",
          "caseNumber",
          "priorCounsel",
          "deadlines",
          "facts",
          "reliefSought",
          "documentsAvailable",
        ],
      ],
      [
        "Consultation",
        ["consultMode", "preferredDate", "preferredTime", "referral", "consent"],
      ],
    ];

    groups.forEach(([title, fields]) => {
      entries.push(`*${title}*`);
      fields.forEach((f) => {
        const v = data.get(f);
        if (v) entries.push(`${labelOf(f)}: ${v}`);
      });
      entries.push("");
    });

    const text = encodeURIComponent(entries.join("\n"));
    window.open(`https://wa.me/91${site.whatsapp}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div>
        <div className={sectionTitle}>1. Personal Details</div>
        <div className={sectionSubtitle}>
          Basic information about you. Kept strictly confidential.
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Full name *</label>
            <input name="fullName" required className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Father / Spouse name</label>
            <input name="fatherSpouse" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Date of birth</label>
            <input type="date" name="dob" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Gender</label>
            <select name="gender" className={fieldCls} defaultValue="">
              <option value="" disabled>Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Prefer not to say</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Occupation</label>
            <input name="occupation" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Mobile *</label>
            <input name="phone" required type="tel" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Alternate mobile</label>
            <input name="altPhone" type="tel" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input name="email" type="email" className={fieldCls} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Residential address</label>
            <textarea name="address" rows={2} className={fieldCls} />
          </div>
        </div>
      </div>

      <div>
        <div className={sectionTitle}>2. Identification</div>
        <div className={sectionSubtitle}>
          For our records — shared only with the courts/authorities as required.
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Aadhaar (last 4)</label>
            <input name="aadhaar" maxLength={4} className={fieldCls} placeholder="XXXX" />
          </div>
          <div>
            <label className={labelCls}>PAN (optional)</label>
            <input name="pan" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Other ID</label>
            <input name="idType" className={fieldCls} placeholder="e.g. Voter ID, Passport" />
          </div>
        </div>
      </div>

      <div>
        <div className={sectionTitle}>3. Matter Details</div>
        <div className={sectionSubtitle}>
          Tell us about the matter you wish to discuss.
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Category of matter *</label>
            <select name="matterCategory" required className={fieldCls} defaultValue="">
              <option value="" disabled>Select</option>
              {specialisations.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
              <option>Other / Not sure</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Opposite party name(s)</label>
            <input name="opposite" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Status of matter</label>
            <select name="caseStatus" className={fieldCls} defaultValue="">
              <option value="" disabled>Select</option>
              <option>Not yet filed</option>
              <option>Notice received</option>
              <option>FIR / complaint stage</option>
              <option>Pending in trial court</option>
              <option>Pending in High Court</option>
              <option>Appeal stage</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Court / Authority</label>
            <input name="court" className={fieldCls} placeholder="e.g. District Court, Gaya" />
          </div>
          <div>
            <label className={labelCls}>Case / FIR number (if any)</label>
            <input name="caseNumber" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Prior counsel engaged?</label>
            <input name="priorCounsel" className={fieldCls} placeholder="Name, if any" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Upcoming dates / deadlines</label>
            <input name="deadlines" className={fieldCls} placeholder="e.g. next hearing on 12 June 2026" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Brief facts of the matter *</label>
            <textarea
              name="facts"
              rows={5}
              required
              className={fieldCls}
              placeholder="Describe the situation in your own words — when, where, who is involved"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Relief / outcome you seek</label>
            <textarea name="reliefSought" rows={3} className={fieldCls} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Documents you can share</label>
            <textarea
              name="documentsAvailable"
              rows={2}
              className={fieldCls}
              placeholder="e.g. FIR copy, agreement, notice, prior orders"
            />
          </div>
        </div>
      </div>

      <div>
        <div className={sectionTitle}>4. Consultation Preferences</div>
        <div className={sectionSubtitle}>
          How and when you would like to consult our team.
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Mode</label>
            <select name="consultMode" className={fieldCls} defaultValue="">
              <option value="" disabled>Select</option>
              <option>Online — Google Meet</option>
              <option>In-Office</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>How did you hear about us?</label>
            <input name="referral" className={fieldCls} placeholder="Search, referral, social media, etc." />
          </div>
          <div>
            <label className={labelCls}>Preferred date</label>
            <input type="date" name="preferredDate" className={fieldCls} />
          </div>
          <div>
            <label className={labelCls}>Preferred time</label>
            <input type="time" name="preferredTime" className={fieldCls} />
          </div>
        </div>

        <label className="mt-5 flex items-start gap-3 text-sm text-[var(--muted)] cursor-pointer">
          <input
            name="consent"
            value="Yes"
            type="checkbox"
            required
            className="mt-1 accent-[var(--accent)]"
          />
          <span>
            I confirm that the information provided is true to the best of my
            knowledge and consent to it being used by Advocate Abhishek &
            Associates to prepare for my consultation. *
          </span>
        </label>
      </div>

      <div>
        <button type="submit" className="btn-primary w-full text-base">
          Submit Intake — Send via WhatsApp
        </button>
        {submitted && (
          <p className="mt-4 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-sm p-3">
            Form prepared. WhatsApp should open in a new tab with your details.
          </p>
        )}
      </div>
    </form>
  );
}

function labelOf(field: string): string {
  const map: Record<string, string> = {
    fullName: "Full name",
    fatherSpouse: "Father/Spouse",
    dob: "Date of birth",
    gender: "Gender",
    occupation: "Occupation",
    phone: "Mobile",
    altPhone: "Alternate mobile",
    email: "Email",
    address: "Address",
    aadhaar: "Aadhaar (last 4)",
    pan: "PAN",
    idType: "Other ID",
    matterCategory: "Category",
    opposite: "Opposite party",
    caseStatus: "Matter status",
    court: "Court / Authority",
    caseNumber: "Case / FIR no.",
    priorCounsel: "Prior counsel",
    deadlines: "Deadlines",
    facts: "Facts",
    reliefSought: "Relief sought",
    documentsAvailable: "Documents",
    consultMode: "Consultation mode",
    preferredDate: "Preferred date",
    preferredTime: "Preferred time",
    referral: "Referral",
    consent: "Consent",
  };
  return map[field] || field;
}
