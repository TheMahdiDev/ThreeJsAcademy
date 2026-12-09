import { projectGalaxy } from "./project-galaxy";
import { projectEarth } from "./project-earth";
import { projectSolar } from "./project-solar";
import { projectRacing } from "./project-racing";
import { projectConfigurator } from "./project-configurator";
import { projectVisualizer } from "./project-visualizer";
import { projectPortfolio } from "./project-portfolio";
import { projectMorph } from "./project-morph";

export interface ProjectStep {
  title: string;
  body: string;
  code?: string;
}

export interface Project {
  slug: string;
  title: string;
  emoji: string;
  level: string;
  hours: string;
  summary: string;
  inspiration: { name: string; url: string; stars: string; note: string };
  skills: string[];
  steps: ProjectStep[];
}

export const projects: Project[] = [
  projectGalaxy,
  projectEarth,
  projectSolar,
  projectRacing,
  projectConfigurator,
  projectVisualizer,
  projectPortfolio,
  projectMorph,
];
