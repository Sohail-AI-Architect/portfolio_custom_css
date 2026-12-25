import React, { useEffect, useState } from "react";
import { FaGithub, FaArrowDown } from "react-icons/fa";
import Navbar from "./Navbar";
import "../app/styles/hero.css";

const roles = [
  "an AI Architect",
  "a Full-Stack Developer",
  "a Next.js & FastAPI Engineer",
];

const stack = [
  "Next.js",
  "FastAPI",
  "PostgreSQL",
  "pgvector",
  "Kafka",
  "AI Agents",
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = current.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next === current) {
            window.setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          const next = current.slice(0, Math.max(0, displayText.length - 1));
          setDisplayText(next);
          if (next.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 38 : 78
    );

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="hero-container" aria-labelledby="hero-title">
      <div className="hero-bg-orb hero-bg-orb-cyan" aria-hidden="true"></div>
      <div className="hero-bg-orb hero-bg-orb-violet" aria-hidden="true"></div>
      <div className="hero-bg-orb hero-bg-orb-indigo" aria-hidden="true"></div>
      <Navbar />
      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-status-pill" data-aos="fade-down">
            <span className="hero-status-dot" aria-hidden="true"></span>
            Available for AI &amp; Full-Stack Projects
          </p>

          <p className="hero-intro" data-aos="fade-up">
            Hello, I&apos;m
          </p>
          <h1 id="hero-title" className="hero-name" data-aos="fade-up" data-aos-delay="50">
            <span className="hero-name-gradient">Sohail Nawaz</span>
          </h1>
          <p
            className="hero-role"
            data-aos="fade-up"
            data-aos-delay="100"
            aria-label={`Role: ${roles[roleIndex].replace(/^an? /, "")}`}
          >
            <span className="hero-role-static">I&apos;m </span>
            <span className="hero-role-dynamic">{displayText}</span>
            <span className="hero-cursor" aria-hidden="true">|</span>
          </p>
          <p className="hero-summary" data-aos="fade-up" data-aos-delay="150">
            AI Architect &amp; Full-Stack Developer building intelligent, production-ready
            platforms with Next.js, TypeScript, and scalable AI backends.
          </p>

          <div className="hero-actions" data-aos="fade-up" data-aos-delay="200">
            <a className="hero-btn hero-btn-primary" href="#projects">
              <span>View Projects</span>
            </a>
            <a className="hero-btn hero-btn-secondary" href="#contact">
              Contact Me
            </a>
            <a
              className="hero-icon-link"
              href="https://github.com/Sohail-AI-Architect"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub size={20} />
            </a>
          </div>

          <div
            className="hero-stack"
            data-aos="fade-up"
            data-aos-delay="250"
            aria-label="Core technology stack"
          >
            <span className="hero-stack-label">Core Stack</span>
            <ul className="hero-stack-list">
              {stack.map((item) => (
                <li className="hero-stack-pill" key={item}>
                  <span className="hero-stack-dot" aria-hidden="true"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        <span className="hero-scroll-mouse" aria-hidden="true">
          <span className="hero-scroll-wheel"></span>
        </span>
        <FaArrowDown className="hero-scroll-arrow" aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
