export type Priority = "VERY HIGH" | "HIGH" | "MODERATE" | "REMAINING";

export type Item = {
  id: string;
  title: string;
  priority: Priority;
  needs: string; // what the answer needs: reaction / mechanism / diagram / theory / conversion
  years: string; // evidence from papers
  doc: string; // slug of the notes page
};

export type Unit = { id: string; title: string; items: Item[] };

export const docs: { slug: string; title: string; group: string; file: string }[] = [
  { slug: "pyq", title: "PYQ Analysis (2024 + 2025)", group: "Phase 1 – Analysis", file: "pyq.md" },
  { slug: "notes-1", title: "Unit I – Alkanes & Cycloalkanes", group: "Phase 2 – Notes", file: "notes-1.md" },
  { slug: "notes-2", title: "Unit II – Alkenes, Dienes, Alkynes", group: "Phase 2 – Notes", file: "notes-2.md" },
  { slug: "notes-3", title: "Unit III – Aromaticity, EAS, SNAr", group: "Phase 2 – Notes", file: "notes-3.md" },
  { slug: "notes-4", title: "Unit IV – Alcohols, Phenols, Glycerol", group: "Phase 2 – Notes", file: "notes-4.md" },
  { slug: "notes-5", title: "Unit V – Carbonyl Reductions, Haloform", group: "Phase 2 – Notes", file: "notes-5.md" },
  { slug: "reactions", title: "Reaction Notebook", group: "Phase 3 – Reactions", file: "reactions.md" },
  { slug: "conversions", title: "Conversions & Reagents", group: "Phase 3 – Reactions", file: "conversions.md" },
  { slug: "qbank", title: "Question Bank", group: "Phase 4 – Practice", file: "qbank.md" },
  { slug: "revision", title: "Revision, One-Day Sheet, Chart", group: "Phase 5 – Revision", file: "revision.md" },
  { slug: "practice", title: "Practice Paper + Key", group: "Phase 5 – Revision", file: "practice.md" },
  { slug: "qc", title: "Quality Check & Caveats", group: "Phase 5 – Revision", file: "qc.md" },
];

export const units: Unit[] = [
  {
    id: "u1",
    title: "Unit I – Alkanes & Cycloalkanes",
    items: [
      { id: "u1-baeyer", title: "Baeyer strain theory – postulates, angle-strain values, limitations, modification", priority: "VERY HIGH", needs: "Theory + calculation + diagram", years: "2024, 2025", doc: "notes-1" },
      { id: "u1-halogenation", title: "Free-radical halogenation of alkanes (mechanism, reactivity & selectivity)", priority: "VERY HIGH", needs: "Mechanism + equations", years: "2024, 2025", doc: "notes-1" },
      { id: "u1-banana", title: "Banana (bent) bond", priority: "MODERATE", needs: "Concept + diagram", years: "2025", doc: "notes-1" },
      { id: "u1-wurtz", title: "Wurtz reaction", priority: "MODERATE", needs: "Reaction + mechanism", years: "2024", doc: "notes-1" },
      { id: "u1-prep", title: "Other preparations: Kolbe, Corey–House, hydrogenation, decarboxylation (standard)", priority: "REMAINING", needs: "Reactions", years: "not yet asked", doc: "notes-1" },
      { id: "u1-sachse", title: "Sachse–Mohr theory, chair/boat cyclohexane (standard)", priority: "REMAINING", needs: "Theory + diagram", years: "part of 2024 'modification'", doc: "notes-1" },
    ],
  },
  {
    id: "u2",
    title: "Unit II – Alkenes, Dienes & Alkynes",
    items: [
      { id: "u2-acidity", title: "Acidic character of alkynes; NaNH₂ alkylation (2025 Q1 problem x + y = 8)", priority: "HIGH", needs: "Theory + reactions", years: "2024 (Q3), 2025 (Q1)", doc: "notes-2" },
      { id: "u2-da", title: "Diels–Alder reaction with examples", priority: "MODERATE", needs: "Mechanism + reactions", years: "2024", doc: "notes-2" },
      { id: "u2-ozonolysis", title: "Ozonolysis of ethylene", priority: "MODERATE", needs: "Mechanism + equation", years: "2024", doc: "notes-2" },
      { id: "u2-polyacet", title: "Polymerisation of acetylene", priority: "MODERATE", needs: "Reactions", years: "2024", doc: "notes-2" },
      { id: "u2-birch", title: "Birch reduction", priority: "MODERATE", needs: "Mechanism + example", years: "2024", doc: "notes-2" },
      { id: "u2-addition", title: "Markovnikov, peroxide effect, hydroboration, hydration (standard)", priority: "REMAINING", needs: "Reactions", years: "not yet asked", doc: "notes-2" },
    ],
  },
  {
    id: "u3",
    title: "Unit III – Aromaticity, Benzene & Aryl Substitution",
    items: [
      { id: "u3-aromatic", title: "Aromatic / antiaromatic / non-aromatic (Hückel rule) – identify given molecules", priority: "VERY HIGH", needs: "Concept + π-electron counting", years: "2024, 2025", doc: "notes-3" },
      { id: "u3-eas", title: "EAS general mechanism (σ-complex)", priority: "VERY HIGH", needs: "Mechanism + diagram", years: "2024, 2025", doc: "notes-3" },
      { id: "u3-nitration", title: "Nitration of benzene", priority: "VERY HIGH", needs: "Mechanism", years: "2025", doc: "notes-3" },
      { id: "u3-sulphonation", title: "Sulphonation of benzene", priority: "VERY HIGH", needs: "Mechanism", years: "2024, 2025", doc: "notes-3" },
      { id: "u3-halogenation", title: "Halogenation (Cl/Br) & iodination of benzene", priority: "VERY HIGH", needs: "Mechanism", years: "2024 (halogenation), 2025 (iodination)", doc: "notes-3" },
      { id: "u3-fc", title: "Friedel–Crafts alkylation & acylation", priority: "VERY HIGH", needs: "Mechanism + comparison", years: "2024, 2025", doc: "notes-3" },
      { id: "u3-snar", title: "Nucleophilic aromatic substitution: addition–elimination & benzyne", priority: "MODERATE", needs: "Mechanism", years: "2024", doc: "notes-3" },
      { id: "u3-directing", title: "Directing effects (standard)", priority: "REMAINING", needs: "Theory", years: "not yet asked", doc: "notes-3" },
    ],
  },
  {
    id: "u4",
    title: "Unit IV – Alcohols, Glycerol, Epoxides, Phenols",
    items: [
      { id: "u4-pinacol", title: "Pinacol–Pinacolone rearrangement + product prediction", priority: "VERY HIGH", needs: "Mechanism + product", years: "2024, 2025", doc: "notes-4" },
      { id: "u4-phenol", title: "Phenol – 'what happens when' (13 reagents)", priority: "VERY HIGH", needs: "Reactions", years: "2024, 2025", doc: "notes-4" },
      { id: "u4-phenolconv", title: "Phenol → salicylaldehyde / benzene / aspirin (Reimer–Tiemann, Kolbe–Schmitt)", priority: "VERY HIGH", needs: "Conversion + mechanism", years: "2025", doc: "notes-4" },
      { id: "u4-alcohol", title: "Alcohols: definition, preparation, physical & chemical properties", priority: "HIGH", needs: "Theory + reactions", years: "2024", doc: "notes-4" },
      { id: "u4-acidity", title: "Acidity of alcohols (CH₃OH vs C₂H₅OH)", priority: "HIGH", needs: "Theory", years: "2025", doc: "notes-4" },
      { id: "u4-dehydration", title: "Dehydration of alcohols", priority: "HIGH", needs: "Mechanism", years: "2024", doc: "notes-4" },
      { id: "u4-glycerol", title: "Glycerol: IUPAC name + 4 conversions", priority: "MODERATE", needs: "Conversions", years: "2025", doc: "notes-4" },
      { id: "u4-ddt", title: "DDT: IUPAC name, laboratory preparation", priority: "MODERATE", needs: "Reaction + mechanism", years: "2025", doc: "notes-4" },
      { id: "u4-epoxide", title: "Epoxides – preparation & reactions", priority: "MODERATE", needs: "Reactions", years: "2024", doc: "notes-4" },
    ],
  },
  {
    id: "u5",
    title: "Unit V – Carbonyl Reductions & Haloform",
    items: [
      { id: "u5-clemmensen", title: "Clemmensen reduction & unsuitable substrates", priority: "MODERATE", needs: "Reaction", years: "2025", doc: "notes-5" },
      { id: "u5-haloform", title: "Haloform reaction with mechanism", priority: "MODERATE", needs: "Mechanism", years: "2025", doc: "notes-5" },
      { id: "u5-wk", title: "Wolff–Kishner reduction (companion)", priority: "REMAINING", needs: "Reaction + mechanism", years: "not yet asked", doc: "notes-5" },
    ],
  },
];

export const allItems: Item[] = units.flatMap((u) => u.items);
