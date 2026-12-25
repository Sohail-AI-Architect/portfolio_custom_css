import React from "react";
import Heading from "./Heading";
import "../app/styles/about.css";

type Stat = {
  label: string;
  value: number;
  detail: string;
};

// Verified on December 25, 2026:
// - GitHub API reports 77 public repositories for Sohail-AI-Architect.
// - 6 projects are featured in this portfolio.
// - 4 of those 6 projects have verified live deployments.
const stats: Stat[] = [
  { label: "Public Repositories", value: 77, detail: "GitHub API" },
  { label: "Featured Projects", value: 6, detail: "Selected builds" },
  { label: "Verified Live Demos", value: 4, detail: "Publicly reachable" },
];

const About = () => {
  return (
    <section id="about" className="section-shell about-section">
      <Heading eyebrow="01 — About" title="Building practical AI with product-grade polish." />

      <div className="about-grid">
        <div className="about-copy">
          <p className="about-lead">
            I&apos;m Sohail Nawaz, an AI Architect and Full-Stack Engineer focused on
            building intelligent, user-friendly products.
          </p>
          <p className="about-text">
            I work across Next.js frontends, FastAPI backends, and agentic AI workflows
            &mdash; turning ideas into clean, production-ready systems.
          </p>
          <p className="about-text">
            I care about clear UX, maintainable architecture, and shipping work that looks
            professional and performs reliably.
          </p>
        </div>

        <div className="about-stats" aria-label="Verified portfolio metrics">
          {stats.map((stat) => (
            <div className="about-stat about-stat-card" key={stat.label}>
              <span className="about-stat-value">{stat.value}</span>
              <div className="about-stat-meta">
                <span className="about-stat-label">{stat.label}</span>
                <span className="about-stat-detail">{stat.detail}</span>
              </div>
            </div>
          ))}
          <p className="about-stats-note">
            Verified December 2026 via the GitHub API and live deployment checks.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
