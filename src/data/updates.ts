export interface Update {
  date: string;
  title: string;
  body: string;
  tag: "register" | "scaffold" | "site" | "project";
  roll?: string;
}

// Curated, human-readable changelog for the whole register. Only high-level
// information belongs here because this site is public.
export const updates: Update[] = [
  {
    date: "2026-11-14",
    title: "Register source restored",
    body: "The canonical register now lives in src/data/register.json and is compiled to the typed module the site imports by scripts/build-register.mjs. The register validates itself — required fields, unique roll numbers and slugs, well-formed analysis rows — and refuses to write a malformed entry. The previous generator referenced by this file no longer existed.",
    tag: "site",
  },
  {
    date: "2026-11-14",
    title: "Commit activity now syncs",
    body: "The activity page was showing an empty placeholder. A sync across all project repositories now records real commit dates and counts, still publishing only dates and counts — never messages, authors or diffs.",
    tag: "site",
  },
  {
    date: "2026-11-14",
    title: "Six projects added to the register",
    body: "The register covered nine of the group's projects; six were missing. CTAB micelle formation, NMA conformational free energy in an electric field, finite-temperature phonon dispersion of BaTiO3, optical response of bending organic crystals, pressure-induced phase transformations of perovskite nanoparticles, and HCN–HNC isomerisation on water-ice clusters are now documented alongside the rest.",
    tag: "register",
  },
  {
    date: "2026-11-14",
    title: "Four new project repositories scaffolded",
    body: "23MS086, 23MS079, 23MS166 and 23MS062 each received a private repository with the standard scaffold — problem statement, methodology, analysis plan, software, timeline, references, a reproducible environment and a repository-hygiene check. Each owner holds admin on their own repository; everyone else keeps read-only access.",
    tag: "scaffold",
  },
  {
    date: "2026-11-14",
    title: "SYCOLEX overview moved out of the group",
    body: "The FIRE 2026 SYCOLEX overview paper is no longer a CH4114 project and has moved to the maintainer's personal account. The group organisation now holds only the CH4114 course repositories.",
    tag: "register",
  },
  {
    date: "2026-09-24",
    title: "Register published",
    body: "All nine CH4114 project entries were standardised into a single register with a consistent problem statement, methodology and analysis plan.",
    tag: "register",
  },
  {
    date: "2026-09-24",
    title: "Per-project repositories scaffolded",
    body: "Each roll number now has a private, view-only repository containing its problem statement, methodology, analysis plan, timeline and a reproducible scaffold.",
    tag: "scaffold",
  },
  {
    date: "2026-09-24",
    title: "Tracker site launched",
    body: "This Astro-based tracker was created to browse every project, read all problem statements in one place and follow activity across the group.",
    tag: "site",
  },
];
