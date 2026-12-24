import React, { useEffect, useRef, useState } from "react";
import "../app/styles/about.css";

type Stat = { label: string; value: number; suffix: string };

const stats: Stat[] = [
  { label: "Projects Built", value: 20, suffix: "+" },
  { label: "Flagship Repos", value: 7, suffix: "+" },
  { label: "CI-Verified Stacks", value: 3, suffix: "" },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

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
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setCounts(stats.map((s) => s.value));
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(stats.map((s) => Math.round(s.value * eased)));
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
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
          <h2 className="about-heading">Building practical AI & web products with polish.</h2>
          <p className="about-text">
            I&apos;m Sohail Nawaz, an AI Architect and Full-Stack Developer focused on
            building modern, user-friendly digital experiences. I work across frontend,
            backend, and AI workflows ? turning ideas into clean, production-ready products.
          </p>
          <p className="about-text">
            I care about clear UX, maintainable systems, and shipping work that looks
            professional and performs reliably.
          </p>
        </div>

        <div className="about-stats" data-aos="fade-left">
          {stats.map((stat, i) => (
            <div className="about-stat-card" key={stat.label}>
              <div className="about-stat-value">
                {counts[i]}
                {stat.suffix}
              </div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
