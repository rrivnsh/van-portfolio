import trMomentsImg from "@/assets/projects/tr-moments/home.webp";
import { experienceData } from "./experienceData";
import { projectsData } from "./projectsData";

interface SkillGroup {
  id: number;
  key: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 1,
    key: "skills.build",
    skills: [
      "Vue.js",
      "Nuxt.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Inertia.js",
      "Pinia",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
  {
    id: 2,
    key: "skills.data_apis",
    skills: [
      "Laravel",
      "PHP",
      "Node.js",
      "Express.js",
      "REST API",
      "JWT Authentication",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    id: 3,
    key: "skills.cloud_devops",
    skills: [
      "Google Cloud Platform",
      "Compute Engine",
      "Cloud Storage",
      "CloudPanel",
      "Docker",
      "Linux",
    ],
  },
  {
    id: 4,
    key: "skills.tools_support",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Figma",
      "Chrome DevTools",
      "Lighthouse",
      "Microsoft Excel",
      "Windows/Linux",
      "Software Installation",
      "Hardware Troubleshooting",
      "Documentation",
    ],
  },
];

// other names for the same skill in the experience and project data
const ALIASES: Record<string, string[]> = {
  "Nuxt.js": ["Nuxt 3"],
  "React.js": ["React"],
  Laravel: ["Laravel REST API"],
  PHP: ["Laravel", "Laravel REST API"],
  "REST API": ["Laravel REST API"],
  "Google Cloud Platform": ["Google Compute Engine", "Google Cloud Storage"],
  "Compute Engine": ["Google Compute Engine"],
  "Cloud Storage": ["Google Cloud Storage"],
  Documentation: ["PRD & SRS", "Mermaid"],
};

interface Evidence {
  /** set for jobs only. then role and place are translation keys */
  role?: string;
  place: string;
  href: string;
  image?: string;
}

const SOURCES: (Evidence & { tech: string[] })[] = [
  {
    place: "TR Moments",
    href: "#work",
    image: trMomentsImg,
    tech: ["React.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  ...projectsData.map((p) => ({ place: p.title, href: "#work", image: p.image, tech: p.tech })),
  ...experienceData.map((e) => ({
    role: e.role,
    place: e.company,
    href: "#journey",
    tech: e.tech,
  })),
];

export const evidenceFor = (skill: string): Evidence[] => {
  const names = [skill, ...(ALIASES[skill] ?? [])];
  return SOURCES.filter((s) => s.tech.some((t) => names.includes(t)));
};
