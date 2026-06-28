import { cache } from "react";

/**
 * Content for the whole site is editable from a Google Sheet.
 *
 *   https://docs.google.com/spreadsheets/d/1-B215beTKf8FiYeJ9WykM_CSqpwu3TWTsTstbGq7k7k
 *
 * The sheet has four tabs:
 *   - "Settings"        key | value      (every scalar + all marketing copy + SEO)
 *   - "Specialisations" title | description | icon
 *   - "Associates"      name | experience | role
 *   - "SupportStaff"    name | role
 *
 * Each tab is read as CSV via the public gviz endpoint (no API key needed because
 * the sheet is link-shared). If the sheet is unreachable or a value is missing,
 * the hard-coded defaults below are used, so the site never breaks.
 *
 * The defaults below are ALSO the seed used to populate the sheet (see
 * scripts/gen-sheet-csv.mjs) — keep them and the sheet in sync.
 */

export const SHEET_ID = "1-B215beTKf8FiYeJ9WykM_CSqpwu3TWTsTstbGq7k7k";
const REVALIDATE_SECONDS = 300;

// ---------------------------------------------------------------------------
// Defaults (also the fallback + the sheet seed)
// ---------------------------------------------------------------------------

export const siteDefaults = {
  // Brand & contact
  name: "Advocate Abhishek & Associates",
  shortName: "AA & Associates",
  tagline: "Justice. Diligence. Trust.",
  phone: "+91 720341772",
  phoneRaw: "720341772",
  whatsapp: "720341772",
  email: "IMO7ABHISHEK@GMAIL.com",
  consultationFee: 1100,
  jurisdiction: "District Court & High Court",
  // Comma-separated list of cities/areas served
  areas: "Gaya Ji, Aurangabad, Patna",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Civil+Court+Gaya,+Bihar&output=embed",
  mapDirectionUrl: "https://www.google.com/maps?q=Civil+Court+Gaya,+Bihar",
  brandInitial: "A",
  brandLine1: "Advocate Abhishek",
  brandLine2: "& Associates",

  // Hero section
  heroBadge: "Established Legal Practice",
  heroHeadingPre: "Trusted Counsel for",
  heroHeadingHighlight:
    "Criminal, Civil, Matrimonial, Corporate, Revenue & Administrative matters",
  heroHeadingPost: "Matters.",
  heroSubtext:
    "Advocate Abhishek Kumar & Associates represents clients at the District Court and the High Court of Patna — serving Gaya Ji, Aurangabad and Patna (Our Legal Services & Professional Network now extend across India) with a team of seasoned advocates.",
  heroStat1Value: "5+",
  heroStat1Label: "Yrs Practice",
  heroStat2Value: "6",
  heroStat2Label: "Specialisations",
  heroStat3Value: "3",
  heroStat3Label: "Cities Served",
  heroCardKicker: "Online Consultancy",
  heroCardTitle: "Available on Google Meet",
  heroCardText:
    "Speak to our advocates from anywhere. Schedule a confidential video consultation and have your matter reviewed by experienced counsel.",
  heroCardBullet1: "Online & in-office options",
  heroCardBullet2: "Pay online for video meets",
  heroCardBullet3: "Intake form before consultation",

  // About section
  aboutHeading: "About the Firm",
  aboutIntro:
    "Headed by Advocate Abhishek Kumar, the firm brings together a seasoned team of specialists with a combined experience of over five decades. Our practice spans matrimonial, civil, corporate, criminal, revenue and administrative law.",
  aboutJurisdictionTitle: "Jurisdiction",
  aboutJurisdictionText:
    "District Court & High Court — appearing before trial courts as well as appellate proceedings at the High Court of Patna.",
  aboutAreasTitle: "Areas of Servicing",
  aboutAreasText:
    "Gaya Ji, Aurangabad, Patna — with offices and associated counsels available across all three regions.",
  aboutPrincipalInitials: "AK",
  aboutPrincipalName: "Advocate Abhishek Kumar",
  aboutPrincipalRole: "Principal Advocate",
  aboutPrincipalBio:
    "Specialisation in Matrimonial, Civil, Corporate, Criminal, Revenue and Administrative matters. Five years of focused litigation experience.",
  aboutStat1Label: "Delhi Practice",
  aboutStat1Value: "2 Years",
  aboutStat2Label: "Gaya & Patna (District & High Court)",
  aboutStat2Value: "3 Years",

  // Practice Areas section
  practiceHeading: "Practice Areas",
  practiceIntro:
    "Comprehensive legal services delivered with rigour, clarity and a client-first approach across the trial and appellate courts.",

  // Team section
  teamHeading: "Our Associates",
  teamIntro:
    "A team of senior counsels and dedicated associates with a combined experience spanning decades across criminal, civil and administrative practice.",
  supportHeading: "Case Management & Support Staff",
  supportIntro:
    "Our advocate clerks coordinate filings, hearings and client communications across the courts we appear in.",

  // Consultation section
  consultHeading: "Consultation & Appointment",
  consultIntro:
    "Choose between in-person discussions at our chamber or a private video consultation over Google Meet — whichever suits you best.",
  consultOnlineKicker: "Online",
  consultOnlineTitle: "Video Consultation",
  consultOnlineText:
    "Confidential session over Google Meet. Convenient for clients outside Bihar or with restricted travel.",
  consultOnlineNote: "Paid online before the meeting",
  consultOnlineBullet1: "Intake form required prior",
  consultOnlineBullet2: "Google Meet link shared on WhatsApp",
  consultOnlineBullet3: "Available 6 days a week",
  consultOfficeKicker: "In-Office",
  consultOfficeTitle: "Office Consultation",
  consultOfficeText:
    "Meet our advocates at the chamber for a face-to-face discussion with the documents in hand.",
  consultOfficeNote: "Payable on arrival at the office",
  consultOfficeBullet1: "Bring relevant documents",
  consultOfficeBullet2: "Walk-in or pre-booked slots",
  consultOfficeBullet3: "Office address on Google Maps",

  // Contact section
  contactHeading: "Visit or Reach Out",
  contactIntro:
    "For appointments, queries or document submission — contact us using the details below or visit our main office.",
  contactPhoneNote: "WhatsApp available on the same number",
  contactOfficeAddress: "Chamber near Civil Court, Gaya Ji, Bihar",
  officeHoursWeekday: "Mon – Sat: 10:00 AM – 7:00 PM",
  officeHoursSunday: "Sunday: By appointment",

  // Footer
  footerAbout:
    "Serving clients with integrity and diligence across Gaya Ji, Aurangabad and Patna — at the District Court and the High Court of Patna.",
  footerDisclaimer:
    "Information on this site is for general purposes only and does not constitute legal advice.",

  // Appointment page
  apptHeading: "Book Your Consultation",
  apptIntro:
    "Choose a mode that suits you. After submission, our team will confirm the slot over WhatsApp and share the payment link (for online consultations) or the office address.",
  apptFeeNote:
    "Same fee for online and offline. Online: pay before the Meet. Offline: pay at the office.",

  // Intake page
  intakeHeading: "Client Intake Form",
  intakeIntro:
    "Please complete this form before your online consultation. The information is treated as confidential and is used only to prepare for your matter. Filling this in advance lets us make best use of the scheduled time.",

  // SEO / metadata
  metaTitle:
    "Advocate Abhishek & Associates | Legal Services in Gaya, Aurangabad & Patna, (Our Legal Services & Professional Network now extend across India)",
  metaDescription:
    "Advocate Abhishek Kumar & Associates — specialists in Criminal, Civil, Matrimonial, Corporate, Revenue & Administrative matters. Serving District Court & High Court across Gaya Ji, Aurangabad and Patna.",
  metaKeywords:
    "Advocate Abhishek, Lawyer Gaya, Lawyer Patna, Lawyer Aurangabad, High Court Lawyer Patna, Matrimonial Lawyer, Criminal Lawyer Bihar, Civil Lawyer Bihar",
  apptMetaTitle: "Book an Appointment | Advocate Abhishek & Associates",
  apptMetaDescription:
    "Schedule an in-office or online (Google Meet) consultation with Advocate Abhishek & Associates. Consultation fee ₹1100.",
  intakeMetaTitle: "Client Intake Form | Advocate Abhishek & Associates",
  intakeMetaDescription:
    "Submit your matter details before your online consultation with Advocate Abhishek & Associates.",
};

export type Site = typeof siteDefaults;

export type Specialisation = {
  title: string;
  description: string;
  icon: string;
};

export type Associate = {
  name: string;
  experience: string;
  role: string;
};

export type SupportStaff = {
  name: string;
  role: string;
};

export const specialisationsDefaults: Specialisation[] = [
  {
    title: "Matrimonial Matters",
    description:
      "Divorce, maintenance, child custody, domestic violence, restitution of conjugal rights and related family disputes handled with sensitivity and discretion.",
    icon: "scales",
  },
  {
    title: "Civil Matters",
    description:
      "Property disputes, title suits, partition, recovery, specific performance, injunction and contract enforcement at trial and appellate stages.",
    icon: "document",
  },
  {
    title: "Corporate Matters",
    description:
      "Company law advisory, commercial agreements, contract drafting, due diligence, dispute resolution and regulatory compliance for businesses.",
    icon: "briefcase",
  },
  {
    title: "Criminal Matters",
    description:
      "Bail applications, anticipatory bail, trial defence, quashing petitions and criminal appeals before District Court and High Court.",
    icon: "shield",
  },
  {
    title: "Revenue Matters",
    description:
      "Land revenue disputes, mutation, demarcation, ceiling proceedings and matters before revenue authorities and Board of Revenue.",
    icon: "land",
  },
  {
    title: "Administrative Matters",
    description:
      "Writ petitions, service matters, government tender disputes and litigation against administrative orders before the High Court.",
    icon: "gavel",
  },
];

export const associatesDefaults: Associate[] = [
  { name: "Jitendra Kumar", experience: "25 Years", role: "Criminal Matter Specialist" },
  {
    name: "Mirtunjay Kumar",
    experience: "25 Years",
    role: "Civil, Revenue & Administrative Matter Specialist",
  },
  { name: "Saket Singh", experience: "3 Years", role: "Criminal & Corporate Specialist" },
  {
    name: "Gopal Sharma",
    experience: "1 Year",
    role: "Criminal Matter Specialist, Assistant Researcher & Management",
  },
];

export const supportStaffDefaults: SupportStaff[] = [
  { name: "Himanshu Kumar", role: "Advocate Clerk" },
  { name: "Sudhakor", role: "Advocate Clerk" },
  { name: "Rajesh Kumar", role: "Advocate Clerk" },
];

export type Content = {
  site: Site;
  specialisations: Specialisation[];
  associates: Associate[];
  supportStaff: SupportStaff[];
};

// ---------------------------------------------------------------------------
// CSV parsing + sheet fetch
// ---------------------------------------------------------------------------

/** Minimal RFC-4180 CSV parser (handles quotes, embedded commas/newlines). */
export function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (c === "\r") {
      // ignore; \n handles the line break
    } else {
      field += c;
    }
  }
  // flush trailing field/row
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function tabUrl(sheetName: string): string {
  return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(
    sheetName,
  )}`;
}

async function fetchTab(sheetName: string): Promise<string[][] | null> {
  try {
    const res = await fetch(tabUrl(sheetName), {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const text = await res.text();
    // gviz returns an HTML error page (not CSV) for unknown tabs.
    if (!text || text.trimStart().startsWith("<")) return null;
    return parseCSV(text);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Loaders (deduped per request via React.cache)
// ---------------------------------------------------------------------------

function looksLikeHeader(a: string, b: string): boolean {
  const k = (a || "").trim().toLowerCase();
  const v = (b || "").trim().toLowerCase();
  return k === "key" && (v === "value" || v === "");
}

async function loadSite(): Promise<Site> {
  const rows = await fetchTab("Settings");
  if (!rows || rows.length === 0) return siteDefaults;

  const overrides: Record<string, string> = {};
  for (const row of rows) {
    const key = (row[0] ?? "").trim();
    if (!key || looksLikeHeader(row[0] ?? "", row[1] ?? "")) continue;
    const value = (row[1] ?? "").trim();
    if (value !== "") overrides[key] = value;
  }

  const defaults = siteDefaults as Record<string, string | number>;
  const result = { ...defaults };
  for (const [key, value] of Object.entries(overrides)) {
    if (!(key in defaults)) continue; // ignore unknown keys
    // Coerce numeric fields (e.g. consultationFee) to numbers.
    if (typeof defaults[key] === "number") {
      result[key] = Number(value) || (defaults[key] as number);
    } else {
      result[key] = value;
    }
  }
  return result as unknown as Site;
}

function rowsToObjects<T>(
  rows: string[][] | null,
  headers: (keyof T & string)[],
  fallback: T[],
): T[] {
  if (!rows || rows.length === 0) return fallback;

  // Drop a header row if the first cell matches the first expected header.
  let data = rows;
  const first = (rows[0]?.[0] ?? "").trim().toLowerCase();
  if (first === headers[0].toLowerCase()) data = rows.slice(1);

  const items = data
    .filter((r) => (r[0] ?? "").trim() !== "")
    .map((r) => {
      const obj = {} as Record<string, string>;
      headers.forEach((h, i) => (obj[h] = (r[i] ?? "").trim()));
      return obj as T;
    });

  return items.length > 0 ? items : fallback;
}

/**
 * Loads all site content. Wrapped in React.cache so that every component in a
 * single request shares the same fetches (one network call per tab per request).
 */
export const getContent = cache(async (): Promise<Content> => {
  const [site, specRows, assocRows, supportRows] = await Promise.all([
    loadSite(),
    fetchTab("Specialisations"),
    fetchTab("Associates"),
    fetchTab("SupportStaff"),
  ]);

  return {
    site,
    specialisations: rowsToObjects<Specialisation>(
      specRows,
      ["title", "description", "icon"],
      specialisationsDefaults,
    ),
    associates: rowsToObjects<Associate>(
      assocRows,
      ["name", "experience", "role"],
      associatesDefaults,
    ),
    supportStaff: rowsToObjects<SupportStaff>(
      supportRows,
      ["name", "role"],
      supportStaffDefaults,
    ),
  };
});

/** Convenience: derive the areas array from the comma-separated `areas` string. */
export function areasList(site: Site): string[] {
  return site.areas
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
}

/** Convenience: derive the keywords array from the comma-separated string. */
export function keywordsList(site: Site): string[] {
  return site.metaKeywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
}
