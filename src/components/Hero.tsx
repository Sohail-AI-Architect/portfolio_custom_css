import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaGithub, FaArrowDown } from "react-icons/fa";
import Navbar from "./Navbar";
import "../app/styles/hero.css";

const roles = [
  "AI Architect",
  "Full-Stack Developer",
  "Next.js & FastAPI Engineer",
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
            window.setTimeout(() => setIsDeleting(true), 1200);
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
      isDeleting ? 45 : 85
    );

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <div id="hero" className="hero-container">
      <div className="hero-bg-orb hero-bg-orb-cyan" aria-hidden="true"></div>
      <div className="hero-bg-orb hero-bg-orb-violet" aria-hidden="true"></div>
      <div className="hero-bg-orb hero-bg-orb-indigo" aria-hidden="true"></div>
      <Navbar />
      <div className="hero-content">
        <div className="hero-visual" data-aos="zoom-in">
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-glow" aria-hidden="true"></div>
            <figure className="hero-portrait-card">
              <div className="hero-portrait-frame">
                <Image
                  src="/hero-portrait.jpg"
                  alt="Sohail Nawaz, AI Architect and Full-Stack Developer"
                  width={896}
                  height={1120}
                  sizes="(max-width: 1024px) 84vw, 380px"
                  quality={95}
                  className="hero-profile-image"
                  priority
                />
                <div className="hero-portrait-overlay" aria-hidden="true"></div>
              </div>
              <figcaption className="hero-status-pill">
                <span className="hero-status-dot" aria-hidden="true"></span>
                Available for AI &amp; Full-Stack Projects
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="hero-text">
          <p className="hero-eyebrow" data-aos="fade-up">
            Building intelligent, production-ready digital products
          </p>
          <p className="hero-intro" data-aos="fade-up">
            Hello, I&apos;m
          </p>
          <h1 className="hero-name" data-aos="fade-up">
            <span className="hero-name-gradient">Sohail Nawaz</span>
          </h1>
          <p className="hero-role" data-aos="fade-up" aria-label={`Role: ${roles[roleIndex]}`}>
            <span className="hero-role-static">I&apos;m an </span>
            <span className="hero-role-dynamic">{displayText}</span>
            <span className="hero-cursor" aria-hidden="true">|</span>
          </p>
          <p className="hero-summary" data-aos="fade-up">
            AI Architect & Full-Stack Developer crafting modern web experiences with
            Next.js, TypeScript, and scalable backend systems.
          </p>

          <div className="hero-actions" data-aos="fade-up">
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
        </div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        <span className="hero-scroll-mouse" aria-hidden="true">
          <span className="hero-scroll-wheel"></span>
        </span>
        <FaArrowDown className="hero-scroll-arrow" aria-hidden="true" />
      </a>
    </div>
  );
};

export default Hero;
