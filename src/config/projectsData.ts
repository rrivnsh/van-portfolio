import { projectImage, type ProjectImage } from "@/assets/projects";

export interface ProjectData {
  id: string;
  title: string;
  desc: string;
  contribution?: string;
  tech: string[];
  /** sheet background, then text */
  colors: [string, string];
  image: ProjectImage;
  phone?: ProjectImage;
  /** live site. without one, the button opens the repo */
  link?: string;
  repo?: string;
  year?: string;
  role?: string;
  award?: string;
}

export const projectsData: ProjectData[] = [
  {
    id: "tr-moments",
    title: "TR Moments",
    desc: "data.tr_moments_desc",
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    colors: ["#4c0b24", "#fff3e1"],
    image: projectImage("tr-moments/home", 1280, 800),
    link: "https://tr-moments.my.id",
  },
  {
    id: "tavio",
    title: "Tavio.id",
    desc: "data.tavio_desc",
    contribution: "data.tavio_contribution",
    tech: ["React.js", "Laravel", "Inertia.js"],
    colors: ["#17245c", "#fff3e1"],
    image: projectImage("tavioid", 1280, 800),
    phone: projectImage("tavioid-phone", 480, 1039),
    link: "https://tavio.id",
    year: "2024 - Present",
    role: "Frontend Developer",
  },
  {
    id: "babygrowth",
    title: "BabyGrowth",
    desc: "data.babygrowth_desc",
    contribution: "data.babygrowth_contribution",
    tech: ["Node.js", "JWT Authentication", "Google Compute Engine", "Google Cloud Storage"],
    colors: ["#cfe39b", "#2b2724"],
    image: projectImage("babygrowth", 1069, 623),
    repo: "https://github.com/Baby-Growth/backend-babygrowth",
    year: "2024",
    role: "Cloud & Backend Developer",
    award: "Best Capstone Product (Bangkit 2024)",
  },
  {
    id: "sixsafe",
    title: "sixsafe.id",
    desc: "data.sixsafe_desc",
    contribution: "data.sixsafe_contribution",
    tech: ["Laravel", "Blade Templates", "HTML", "CSS"],
    colors: ["#bcd7ee", "#2b2724"],
    image: projectImage("sixsafe", 1280, 800),
    phone: projectImage("sixsafe-phone", 480, 1039),
    link: "https://sixsafe.id",
    year: "2024 - 2025",
    role: "Frontend / UI Developer",
  },
  {
    id: "apotek",
    title: "Apotek Doctor M+",
    desc: "data.apotek_desc",
    contribution: "data.apotek_contribution",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    colors: ["#1c4a3b", "#fff3e1"],
    image: projectImage("apotek", 1280, 720),
    link: "https://apotekdoctorm.id",
    year: "2024 - 2025",
    role: "Frontend & Team Coordinator",
  },
  {
    id: "ewastepas",
    title: "EWastepas",
    desc: "data.ewastepas_desc",
    contribution: "data.ewastepas_contribution",
    tech: ["React", "Tailwind CSS", "Progressive Web App"],
    colors: ["#f2d479", "#2b2724"],
    image: projectImage("ewastepas", 1280, 611),
    repo: "https://github.com/orgs/Ewastepas/repositories",
    year: "2023 - 2024",
    role: "Frontend Developer",
  },
];
