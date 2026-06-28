# Populating the content Google Sheet

The website reads all its content from this sheet:
https://docs.google.com/spreadsheets/d/1-B215beTKf8FiYeJ9WykM_CSqpwu3TWTsTstbGq7k7k

It needs **four tabs** with these exact names (case-sensitive):

| Tab name          | Columns                     |
| ----------------- | --------------------------- |
| `Settings`        | key, value                  |
| `Specialisations` | title, description, icon    |
| `Associates`      | name, experience, role      |
| `SupportStaff`    | name, role                  |

## One-time import (≈2 minutes)

For each CSV file in this folder (`Settings.csv`, `Specialisations.csv`,
`Associates.csv`, `SupportStaff.csv`):

1. Open the sheet → **File → Import**.
2. **Upload** tab → drag in the CSV.
3. Import location: **Insert new sheet(s)** → **Import data**.
   (Google names the new tab after the file, e.g. `Settings`.)

After importing all four, delete the empty default `Sheet1` if you like.

## Editing content later

Just edit the cells. Changes appear on the live site within ~5 minutes
(the page revalidates every 300 seconds).

- **Settings** is a simple key → value list. Don't rename the keys in column A
  (the code looks them up by key); only edit column B values.
- **Specialisations** `icon` must be one of: `scales`, `document`, `briefcase`,
  `shield`, `land`, `gavel`.
- Add/remove rows in the list tabs freely (e.g. a new associate).
- `areas` and `metaKeywords` in Settings are comma-separated lists in one cell.
- If the sheet is ever unreachable, the site falls back to the built-in
  defaults (it never breaks).

## Regenerating these CSVs

The CSVs are generated from the defaults in `src/lib/site.ts`:

```
node scripts/gen-sheet-csv.mjs
```
