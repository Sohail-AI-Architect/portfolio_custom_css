import React from "react";
import Heading from "./Heading";
import "../app/styles/skills.css";

type SkillGroup = {
  index: string;
  label: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    index: "01",
    label: "AI & LLMs",
    items: ["MCP", "OpenAI Agents SDK", "RAG Pipelines", "pgvector", "Groq", "Gemini"],
  },
  {
    index: "02",
    label: "Backend & Data",
    items: ["FastAPI", "Python", "PostgreSQL", "Apache Kafka", "Supabase", "SQLite"],
  },
  {
    index: "03",
    label: "Frontend & Cloud",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Start", "Docker"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-shell skills-section">
      <Heading
        eyebrow="03 — Capabilities"
        title="Technical Stack"
        description="The tools behind the work: agentic AI systems, event-driven backends, and modern product interfaces."
      />

      <div className="skills-list">
        {skillGroups.map((group) => (
          <div className="skills-row" key={group.label}>
            <div className="skills-row-label">
              <span className="skills-row-index" aria-hidden="true">
                {group.index}
              </span>
              <h3 className="skills-row-title">{group.label}</h3>
            </div>
            <ul className="skills-chips">
              {group.items.map((skill) => (
                <li className="skill-chip" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
