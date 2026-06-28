// Generates the four sheet tabs as CSV from the exact defaults in src/lib/site.ts.
// Run:  node scripts/gen-sheet-csv.mjs
// Output: sheet/Settings.csv, Specialisations.csv, Associates.csv, SupportStaff.csv
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const {
  siteDefaults,
  specialisationsDefaults,
  associatesDefaults,
  supportStaffDefaults,
} = await import(join(root, "src/lib/site.ts"));

const esc = (v) => {
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const row = (cells) => cells.map(esc).join(",");

const settings = ["key,value"];
for (const [k, v] of Object.entries(siteDefaults)) settings.push(row([k, v]));

const specs = ["title,description,icon"];
for (const s of specialisationsDefaults) specs.push(row([s.title, s.description, s.icon]));

const assoc = ["name,experience,role"];
for (const a of associatesDefaults) assoc.push(row([a.name, a.experience, a.role]));

const support = ["name,role"];
for (const s of supportStaffDefaults) support.push(row([s.name, s.role]));

const outDir = join(root, "sheet");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "Settings.csv"), settings.join("\n") + "\n");
writeFileSync(join(outDir, "Specialisations.csv"), specs.join("\n") + "\n");
writeFileSync(join(outDir, "Associates.csv"), assoc.join("\n") + "\n");
writeFileSync(join(outDir, "SupportStaff.csv"), support.join("\n") + "\n");

console.log("Wrote 4 CSV files to sheet/:");
console.log("  Settings.csv        ", Object.keys(siteDefaults).length, "rows");
console.log("  Specialisations.csv ", specialisationsDefaults.length, "rows");
console.log("  Associates.csv      ", associatesDefaults.length, "rows");
console.log("  SupportStaff.csv    ", supportStaffDefaults.length, "rows");
