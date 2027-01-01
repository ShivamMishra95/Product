import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ProjectStatus } from "@/data/portfolio";

const projectsDirectory = path.join(process.cwd(), "src/content/projects");

export interface ProjectFrontmatter {
  title: string;
  index: string;
  tagline: string;
  summary: string;
  category: string;
  status: ProjectStatus;
  ownership: "Self-Initiated" | "Team Project";
  role: string;
  timeframe: string;
  dataNote: string;
  githubUrl?: string;
  demoUrl?: string;
  deliverables?: string[];
}

export interface ProjectDocument {
  slug: string;
  frontmatter: ProjectFrontmatter;
  content: string;
}

export function getAllProjectSlugs(): string[] {
  if (!fs.existsSync(projectsDirectory)) return [];
  return fs
    .readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getProjectBySlug(slug: string): ProjectDocument | null {
  const safeSlug = path.basename(slug);
  const fullPath = path.join(projectsDirectory, `${safeSlug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug: safeSlug,
    frontmatter: data as ProjectFrontmatter,
    content,
  };
}

export function getAllProjects(): ProjectDocument[] {
  return getAllProjectSlugs()
    .map((slug) => getProjectBySlug(slug))
    .filter((doc): doc is ProjectDocument => doc !== null)
    .sort((a, b) => a.frontmatter.index.localeCompare(b.frontmatter.index));
}
