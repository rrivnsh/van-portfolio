import * as ProjectImages from "@/assets/projects";

export interface ProjectData {
  id: number;
  title: string;
  desc: string;
  contribution: string;
  tech: string[];
  /** sheet background, then text */
  colors: [string, string];
  image: string;
  /** 480x1039 */
  phone?: string;
  imageWidth: number;
  imageHeight: number;
  link: string | null;
  repo: string | null;
  year: string;
  role: string;
  award?: string;
}

export const projectsData: ProjectData[] = [
  {
    id: 1,
    title: "Tavio.id",
    desc: "data.tavio_desc",
    contribution: "data.tavio_contribution",
    tech: ["React.js", "Laravel", "Inertia.js"],
    colors: ["#17245c", "#fff3e1"],
    image: ProjectImages.tavioidImg,
    phone: ProjectImages.tavioidPhoneImg,
    imageWidth: 1280,
    imageHeight: 800,
    link: "https://tavio.id",
    repo: null,
    year: "2024 - Present",
    role: "Frontend Developer",
  },
  {
    id: 2,
    title: "BabyGrowth",
    desc: "data.babygrowth_desc",
    contribution: "data.babygrowth_contribution",
    tech: ["Node.js", "JWT Authentication", "Google Compute Engine", "Google Cloud Storage"],
    colors: ["#cfe39b", "#2b2724"],
    image: ProjectImages.babygrowthImg,
    imageWidth: 1069,
    imageHeight: 623,
    link: null,
    repo: "https://github.com/Baby-Growth/backend-babygrowth",
    year: "2024",
    role: "Cloud & Backend Developer",
    award: "Best Capstone Product (Bangkit 2024)",
  },
  {
    id: 3,
    title: "sixsafe.id",
    desc: "data.sixsafe_desc",
    contribution: "data.sixsafe_contribution",
    tech: ["Laravel", "Blade Templates", "HTML", "CSS"],
    colors: ["#bcd7ee", "#2b2724"],
    image: ProjectImages.sixsafeImg,
    phone: ProjectImages.sixsafePhoneImg,
    imageWidth: 1280,
    imageHeight: 800,
    link: "https://sixsafe.id",
    repo: null,
    year: "2024 - 2025",
    role: "Frontend / UI Developer",
  },
  {
    id: 4,
    title: "Apotek Doctor M+",
    desc: "data.apotek_desc",
    contribution: "data.apotek_contribution",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    colors: ["#1c4a3b", "#fff3e1"],
    image: ProjectImages.apotekImg,
    imageWidth: 1919,
    imageHeight: 1079,
    link: "https://apotekdoctorm.id",
    repo: null,
    year: "2024 - 2025",
    role: "Frontend & Team Coordinator",
  },
  {
    id: 5,
    title: "EWastepas",
    desc: "data.ewastepas_desc",
    contribution: "data.ewastepas_contribution",
    tech: ["React", "Tailwind CSS", "Progressive Web App"],
    colors: ["#f2d479", "#2b2724"],
    image: ProjectImages.ewastepasImg,
    imageWidth: 1904,
    imageHeight: 909,
    link: null,
    repo: "https://github.com/orgs/Ewastepas/repositories",
    year: "2023 - 2024",
    role: "Frontend Developer",
  },
];
