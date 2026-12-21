import * as ProjectImages from "@/assets/projects/index";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectData {
  id: number;
  title: string;
  desc: string;
  fullDesc: string;
  contribution: string;
  tech: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  link: string | null;
  repo: string | null;
  category: string;
  year: string;
  role: string;
  statusKey: string;
  award?: string;
  metrics?: ProjectMetric[];
}

export const projectsData: ProjectData[] = [
  {
    id: 1,
    title: "Tavio.id",
    desc: "data.tavio_desc",
    fullDesc: "data.tavio_full_desc",
    contribution: "data.tavio_contribution",
    tech: ["React.js", "Laravel", "Inertia.js"],
    image: ProjectImages.tavioidImg,
    imageWidth: 1902,
    imageHeight: 998,
    link: "https://tavio.id",
    repo: null,
    category: "Link-in-Bio Commerce",
    year: "2024 - Present",
    role: "Frontend Developer",
    statusKey: "project_detail.status_production",
    metrics: [
      { label: "Stack", value: "React + Inertia" },
      { label: "Version", value: "v1 Live" },
      { label: "Domain", value: "Commerce" },
    ],
  },
  {
    id: 2,
    title: "BabyGrowth",
    desc: "data.babygrowth_desc",
    fullDesc: "data.babygrowth_full_desc",
    contribution: "data.babygrowth_contribution",
    tech: ["Node.js", "JWT Authentication", "Google Compute Engine", "Google Cloud Storage"],
    image: ProjectImages.babygrowthImg,
    imageWidth: 1069,
    imageHeight: 623,
    link: null,
    repo: "https://github.com/Baby-Growth/backend-babygrowth",
    category: "Capstone Backend & Cloud",
    year: "2024",
    role: "Cloud & Backend Developer",
    statusKey: "project_detail.status_capstone",
    award: "Best Capstone Product (Bangkit 2024)",
    metrics: [
      { label: "Recognition", value: "Best of 200+" },
      { label: "Backend", value: "Node.js & JWT" },
      { label: "Cloud", value: "GCP Compute" },
    ],
  },
  {
    id: 3,
    title: "sixsafe.id",
    desc: "data.sixsafe_desc",
    fullDesc: "data.sixsafe_full_desc",
    contribution: "data.sixsafe_contribution",
    tech: ["Laravel", "Blade Templates", "HTML", "CSS"],
    image: ProjectImages.sixsafeImg,
    imageWidth: 1903,
    imageHeight: 997,
    link: "https://sixsafe.id",
    repo: null,
    category: "Training Platform",
    year: "2024 - 2025",
    role: "Frontend / UI Developer",
    statusKey: "project_detail.status_live",
    metrics: [
      { label: "Templating", value: "Laravel Blade" },
      { label: "Scope", value: "UI & Dashboards" },
      { label: "Domain", value: "Cybersecurity" },
    ],
  },
  {
    id: 4,
    title: "Apotek Doctor M+",
    desc: "data.apotek_desc",
    fullDesc: "data.apotek_full_desc",
    contribution: "data.apotek_contribution",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image: ProjectImages.apotekImg,
    imageWidth: 1919,
    imageHeight: 1079,
    link: "https://apotekdoctorm.id",
    repo: "https://github.com/rrivnsh",
    category: "Web Application",
    year: "2024 - 2025",
    role: "Frontend & Team Coordinator",
    statusKey: "project_detail.status_project",
    metrics: [
      { label: "Scope", value: "Inventory & Sales" },
      { label: "Role", value: "UI & Coordination" },
    ],
  },
  {
    id: 5,
    title: "EWastepas",
    desc: "data.ewastepas_desc",
    fullDesc: "data.ewastepas_full_desc",
    contribution: "data.ewastepas_contribution",
    tech: ["React", "Tailwind CSS", "Progressive Web App"],
    image: ProjectImages.ewastepasImg,
    imageWidth: 1904,
    imageHeight: 998,
    link: "https://ewastepas.my.id",
    repo: "https://github.com/orgs/Ewastepas/repositories",
    category: "Academic PWA Project",
    year: "2023 - 2024",
    role: "Frontend Developer",
    statusKey: "project_detail.status_project",
    metrics: [
      { label: "Format", value: "PWA Web App" },
      { label: "Stack", value: "React + Tailwind" },
    ],
  },
];
