import React, { useEffect, useRef, useState } from "react";
import "../app/styles/about.css";

type Stat = { label: string; value: number };

// Verified on December 25, 2026:
// - GitHub API reports 77 public repositories for Sohail-AI-Architect.
// - 6 projects are featured in this portfolio.
// - 5 of those 6 projects have verified live deployments.
const stats: Stat[] = [
  { label: "Public Repositories", value: 77 },
  { label: "Featured Projects", value: 6 },
  { label: "Verified Live Demos", value: 5 },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() => stats.map((stat) => stat.value));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(stats.map((stat) => Math.round(stat.value * eased)));
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setCounts(stats.map((stat) => stat.value));
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [started]);

  return (
    <div id="about" className="about-container" ref={sectionRef}>
      <div className="about-grid">
        <div className="about-copy" data-aos="fade-right">
          <p className="about-kicker">About Me</p>
          <h2 className="about-heading">Building practical AI &amp; web products with polish.</h2>
          <p className="about-text">
            I&apos;m Sohail Nawaz, an AI Architect and Full-Stack Developer focused on
            building intelligent, user-friendly products. I work across Next.js
            frontends, FastAPI backends, and agentic AI workflows &mdash; turning ideas
            into clean, production-ready systems.
          </p>
          <p className="about-text">
            I care about clear UX, maintainable architecture, and shipping work that
            looks professional and performs reliably.
          </p>
        </div>

        <div className="about-stats" data-aos="fade-left">
          {stats.map((stat, i) => (
            <div className="about-stat-card" key={stat.label}>
              <div className="about-stat-value">{counts[i]}</div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
          <p className="about-stats-note">
            Counts verified in December 2026 via the GitHub API and live deployment checks.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
