import React from "react";
import "../app/styles/skills.css";

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "pgvector",
  "Apache Kafka",
  "Supabase",
  "MCP",
  "Docker",
];

const Skills = () => {
  return (
    <div id="skills" className="skills-container">
      <div className="skills-grid">
        <div data-aos="fade-right" className="skills-left">
          <p className="skills-kicker">Core Stack</p>
          <h2 className="skills-heading">Technologies I work with</h2>
          <p className="skills-text">
            I build modern web products with a focus on clean UI, performance, and
            maintainable architecture. My stack spans React and Next.js frontends,
            FastAPI backends, PostgreSQL and pgvector data layers, event-driven Kafka
            pipelines, and MCP-powered AI agents.
          </p>
        </div>

        <div className="skills-right" data-aos="fade-left">
          <div className="skills-chips">
            {skills.map((skill, index) => (
              <div
                className="skill-chip"
                key={skill}
                data-aos="zoom-in"
                data-aos-delay={index * 60}
              >
                <span className="skill-chip-dot" aria-hidden="true"></span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
