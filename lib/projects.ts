import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import projectGroupsJson from "@/data/project-groups.json";
import type { Project, ProjectGroup, ProjectSummary } from "@/lib/content-types";

const projectsDirectory = path.join(process.cwd(), "data", "projects");
const projectGroups = projectGroupsJson as ProjectGroup[];

async function readProjectFile(fileName: string): Promise<Project> {
  const filePath = path.join(projectsDirectory, fileName);
  const raw = await fs.readFile(filePath, "utf-8");

  return JSON.parse(raw) as Project;
}

function toSummary(project: Project): ProjectSummary {
  return {
    slug: project.slug,
    eyebrow: project.eyebrow,
    imageAlt: project.coverAlt,
    imageSrc: project.coverImage,
    tags: project.stack.slice(0, 3),
    title: project.title,
    description: project.subtitle,
    highlight: project.highlight,
  };
}

export async function getAllProjects(): Promise<Project[]> {
  const entries = await fs.readdir(projectsDirectory);
  const projectFiles = entries.filter((entry) => entry.endsWith(".json"));
  const projects = await Promise.all(projectFiles.map((fileName) => readProjectFile(fileName)));

  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    return await readProjectFile(`${slug}.json`);
  } catch {
    return null;
  }
}

export async function getProjectSummariesInOrder(order: string[]): Promise<ProjectSummary[]> {
  const projects = await getAllProjects();
  const bySlug = new Map(projects.map((project) => [project.slug, project]));

  return order
    .map((slug) => bySlug.get(slug))
    .filter((project): project is Project => Boolean(project))
    .map(toSummary);
}

export type ProjectGroupWithProjects = Omit<ProjectGroup, "projects"> & { projects: ProjectSummary[] };

/** The groups of the /projects page, each with its projects in listed order. */
export async function getProjectGroups(): Promise<ProjectGroupWithProjects[]> {
  return Promise.all(
    projectGroups.map(async (group) => ({ ...group, projects: await getProjectSummariesInOrder(group.projects) })),
  );
}

/** The project listed after this one on /projects; the last one leads back to the first. */
export async function getNextProject(slug: string): Promise<ProjectSummary | null> {
  const order = projectGroups.flatMap((group) => group.projects);
  const index = order.indexOf(slug);

  if (index === -1 || order.length < 2) {
    return null;
  }

  const [next] = await getProjectSummariesInOrder([order[(index + 1) % order.length]]);

  return next ?? null;
}
