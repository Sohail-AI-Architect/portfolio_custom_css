import React from "react";
import { FiArrowRight, FiMail } from "react-icons/fi";
import "../app/styles/hero.css";

const Hero = () => {
  return (
    <section id="hero" className="hero-container" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid"></div>
        <div className="hero-spotlight"></div>
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-status-pill">
            <span className="hero-status-dot" aria-hidden="true"></span>
            Available for AI &amp; Full-Stack Projects
          </p>

          <h1 id="hero-title" className="hero-name">
            Sohail Nawaz
          </h1>

          <p className="hero-role">
            <span className="hero-role-part">AI Architect</span>{" "}
            <span className="hero-role-sep" aria-hidden="true">
              &middot;
            </span>{" "}
            <span className="hero-role-part hero-role-part--2">Full-Stack Engineer</span>{" "}
            <span className="hero-role-sep" aria-hidden="true">
              &middot;
            </span>{" "}
            <span className="hero-role-part hero-role-part--3">LLM Systems</span>
            <span className="hero-role-caret" aria-hidden="true"></span>
          </p>

          <p className="hero-summary">
            I design and ship production AI systems &mdash; agentic workflows, retrieval
            pipelines, and resilient full-stack products.
          </p>

          <div className="hero-actions">
            <a className="hero-btn hero-btn-primary" href="#projects">
              View Projects
              <FiArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="hero-btn hero-btn-secondary" href="#contact">
              <FiMail size={15} aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-terminal-wrap">
          <div className="hero-terminal" role="group" aria-label="System status overview">
            <div className="terminal-bar">
              <div className="terminal-dots" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="terminal-title">sohail@portfolio: ~/system</span>
              <span className="terminal-state">
                <span className="terminal-state-dot" aria-hidden="true"></span>
                online
              </span>
            </div>

            <div className="terminal-body">
              <div className="terminal-row">
                <span className="terminal-prompt" aria-hidden="true">
                  $
                </span>
                <span className="terminal-command">status --live</span>
              </div>
              <div className="terminal-output terminal-output--status">
                <span className="terminal-pulse-dot" aria-hidden="true"></span>
                <span>
                  <strong>77</strong> repos &middot; <strong>6</strong> flagship &middot;{" "}
                  <strong>4</strong> live demos
                </span>
              </div>

              <div className="terminal-divider" aria-hidden="true"></div>

              <div className="terminal-row">
                <span className="terminal-prompt" aria-hidden="true">
                  $
                </span>
                <span className="terminal-command">stack --core</span>
              </div>
              <div className="terminal-output">
                Next.js &middot; FastAPI &middot; pgvector &middot; Kafka
              </div>

              <div className="terminal-divider" aria-hidden="true"></div>

              <div className="terminal-row">
                <span className="terminal-prompt" aria-hidden="true">
                  $
                </span>
                <span className="terminal-command">focus --current</span>
              </div>
              <div className="terminal-output">
                Agentic AI &middot; RAG &middot; Event-driven backends
              </div>

              <div className="terminal-row terminal-row--prompt" aria-hidden="true">
                <span className="terminal-prompt">$</span>
                <span className="terminal-cursor"></span>
              </div>
            </div>

            <div className="terminal-footer">
              <span>metrics verified &middot; Dec 2026</span>
              <span className="terminal-footer-mark" aria-hidden="true">
                AI / FULL-STACK
              </span>
            </div>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true"></span>
      </a>
    </section>
  );
};

export default Hero;
