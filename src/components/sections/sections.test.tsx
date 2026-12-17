import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import experienceData from "@/data/experience.json";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import metricsData from "@/data/metrics.json";
import howIWorkData from "@/data/how-i-work.json";
import type { HowIWork, Metric, Project, SkillCategory, WorkExperience } from "@/types";
import { yearsLabel } from "@/lib/profile";
import { ExperienceSection } from "./ExperienceSection";
import { HowIWorkSection } from "./HowIWorkSection";
import { MetricsSection } from "./MetricsSection";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";

describe("MetricsSection", () => {
  it("computes years of experience and shows the other values", () => {
    render(<MetricsSection metrics={metricsData as Metric[]} />);
    expect(screen.getByText(yearsLabel(new Date()))).toBeInTheDocument();
    expect(screen.getByText("1 → 3")).toBeInTheDocument();
  });
});

describe("ExperienceSection", () => {
  it("renders every role with its highlights", () => {
    const experiences = experienceData as WorkExperience[];
    render(<ExperienceSection experiences={experiences} />);
    for (const e of experiences) {
      expect(screen.getByText(e.company)).toBeInTheDocument();
      expect(screen.getByText(e.highlights[0])).toBeInTheDocument();
    }
  });
});

describe("ProjectsSection", () => {
  it("renders case studies as labelled fields", () => {
    const projects = projectsData as Project[];
    render(<ProjectsSection projects={projects} />);
    const card = screen
      .getByRole("heading", { name: projects[0].title })
      .closest("div.h-full") as HTMLElement;
    expect(within(card).getByText("Problem")).toBeInTheDocument();
    expect(within(card).getByText(projects[0].caseStudy!.outcome!)).toBeInTheDocument();
  });

  it("leads with the Gleater and Vue rewrite case studies", () => {
    render(<ProjectsSection projects={projectsData as Project[]} />);
    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles.slice(0, 2)).toEqual([
      "Gleater — Smart Fridge Retail",
      "Association Management System Rewrite",
    ]);
  });
});

describe("SkillsSection", () => {
  it("lists core skills before the rest in each category", () => {
    const categories = skillsData as SkillCategory[];
    render(<SkillsSection skillCategories={categories} />);
    const frontend = screen.getByRole("heading", { name: "Frontend" }).parentElement!;
    const first = within(frontend).getAllByTitle(/^Core/)[0];
    const familiar = within(frontend).getByText("Three.js");
    expect(first.compareDocumentPosition(familiar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe("HowIWorkSection", () => {
  it("shows every principle and the verification loop", () => {
    const data = howIWorkData as HowIWork;
    render(<HowIWorkSection howIWork={data} />);
    for (const p of data.principles) {
      expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument();
    }
    expect(screen.getAllByRole("listitem")).toHaveLength(data.loop.length);
    expect(screen.getByRole("link", { name: /CI/ })).toHaveAttribute(
      "href",
      "https://github.com/davixx95/nextjs-portfolio/actions",
    );
  });
});
