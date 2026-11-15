export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  sector: string;
  period: string;
  desc: string;
  highlights: string[];
  tech: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    role: "data.exp_dremaxtion_role",
    company: "data.exp_dremaxtion_company",
    sector: "data.exp_dremaxtion_sector",
    period: "data.exp_dremaxtion_period",
    desc: "data.exp_dremaxtion_desc",
    highlights: [
      "data.exp_dremaxtion_hl_1",
      "data.exp_dremaxtion_hl_2",
      "data.exp_dremaxtion_hl_3",
    ],
    tech: ["Vue.js", "TypeScript", "Tailwind CSS", "Laravel", "Inertia.js", "Component Architecture"],
  },
  {
    id: 2,
    role: "data.exp_gdc_role",
    company: "data.exp_gdc_company",
    sector: "data.exp_gdc_sector",
    period: "data.exp_gdc_period",
    desc: "data.exp_gdc_desc",
    highlights: [
      "data.exp_gdc_hl_1",
      "data.exp_gdc_hl_2",
      "data.exp_gdc_hl_3",
    ],
    tech: ["Google Cloud Platform", "Virtual Machines", "Curriculum Design", "Mentoring"],
  },
  {
    id: 3,
    role: "data.exp_bangkit_role",
    company: "data.exp_bangkit_company",
    sector: "data.exp_bangkit_sector",
    period: "data.exp_bangkit_period",
    desc: "data.exp_bangkit_desc",
    highlights: [
      "data.exp_bangkit_hl_1",
      "data.exp_bangkit_hl_2",
      "data.exp_bangkit_hl_3",
    ],
    tech: ["Node.js", "REST API", "JWT Auth", "Google Compute Engine", "Cloud Storage"],
  },
  {
    id: 4,
    role: "data.exp_smk_role",
    company: "data.exp_smk_company",
    sector: "data.exp_smk_sector",
    period: "data.exp_smk_period",
    desc: "data.exp_smk_desc",
    highlights: [
      "data.exp_smk_hl_1",
      "data.exp_smk_hl_2",
      "data.exp_smk_hl_3",
    ],
    tech: ["Hardware Troubleshooting", "Network Configuration", "Data Admin", "MS Excel"],
  },
];
