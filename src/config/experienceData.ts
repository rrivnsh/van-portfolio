interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  highlights: string[];
  tech: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    role: "data.exp_seameo_role",
    company: "data.exp_seameo_company",
    period: "data.exp_seameo_period",
    highlights: ["data.exp_seameo_hl_1", "data.exp_seameo_hl_2", "data.exp_seameo_hl_3"],
    tech: ["Laravel", "CMS Integration", "Database Design", "PRD & SRS", "Mermaid", "Lighthouse"],
  },
  {
    id: 2,
    role: "data.exp_dreamaxtion_apprentice_role",
    company: "data.exp_dreamaxtion_company",
    period: "data.exp_dreamaxtion_apprentice_period",
    highlights: [
      "data.exp_dreamaxtion_apprentice_hl_1",
      "data.exp_dreamaxtion_apprentice_hl_2",
      "data.exp_dreamaxtion_apprentice_hl_3",
    ],
    tech: ["Nuxt 3", "Vue.js", "TypeScript", "Laravel REST API", "Tailwind CSS", "Responsive UI"],
  },
  {
    id: 3,
    role: "data.exp_dreamaxtion_intern_role",
    company: "data.exp_dreamaxtion_company",
    period: "data.exp_dreamaxtion_intern_period",
    highlights: [
      "data.exp_dreamaxtion_intern_hl_1",
      "data.exp_dreamaxtion_intern_hl_2",
      "data.exp_dreamaxtion_intern_hl_3",
    ],
    tech: ["Vue.js", "TypeScript", "Tailwind CSS", "Laravel", "Inertia.js", "Figma"],
  },
  {
    id: 4,
    role: "data.exp_gdc_role",
    company: "data.exp_gdc_company",
    period: "data.exp_gdc_period",
    highlights: ["data.exp_gdc_hl_1", "data.exp_gdc_hl_2"],
    tech: ["Google Cloud Platform", "Virtual Machines", "Learning Modules", "Hands-on Practice"],
  },
  {
    id: 5,
    role: "data.exp_bangkit_role",
    company: "data.exp_bangkit_company",
    period: "data.exp_bangkit_period",
    highlights: ["data.exp_bangkit_hl_1", "data.exp_bangkit_hl_2", "data.exp_bangkit_hl_3"],
    tech: ["Node.js", "REST API", "JWT Authentication", "Google Compute Engine", "Cloud Storage"],
  },
  {
    id: 6,
    role: "data.exp_smk_role",
    company: "data.exp_smk_company",
    period: "data.exp_smk_period",
    highlights: ["data.exp_smk_hl_1", "data.exp_smk_hl_2", "data.exp_smk_hl_3"],
    tech: ["Microsoft Excel", "Wi-Fi Troubleshooting", "Software Installation", "Printer Sharing"],
  },
];
