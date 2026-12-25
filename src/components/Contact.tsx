"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub } from "react-icons/fi";
import Heading from "./Heading";
import "../app/styles/contact.css";

const CONTACT_EMAIL = "sohailmahum8@gmail.com";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }
    };
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleCopyEmail = async () => {
    if (copyTimer.current !== null) {
      window.clearTimeout(copyTimer.current);
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = CONTACT_EMAIL;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setCopyError(false);
      copyTimer.current = window.setTimeout(() => {
        setCopied(false);
        copyTimer.current = null;
      }, 2200);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      setStatus("error");
      setFeedback("Please complete all fields before sending.");
      return;
    }

    if (!emailPattern.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("success");
    setFeedback(
      "Your email draft was opened in your mail app. This is a client-side demo form (no backend submission)."
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-shell contact-section">
      <Heading
        eyebrow="04 — Contact"
        title="Let's build something reliable."
        description="Have a project or collaboration in mind? Send a message and I'll get back to you."
      />

      <div className="contact-shell">
        <div className="contact-aside">
          <p className="contact-kicker">Start a conversation</p>
          <h3 className="contact-heading">
            Direct line for new projects and collaborations.
          </h3>
          <p className="contact-text">
            I&apos;m available for AI systems, RAG pipelines, and full-stack
            product work. Reach out by email or send a note through the form.
          </p>

          <div className="contact-channels">
            <div className="contact-channel">
              <div className="contact-channel-head">
                <span className="contact-channel-label">Email</span>
                <span className="contact-channel-hint">Copy address</span>
              </div>
              <div className="contact-channel-row">
                <a
                  className="contact-channel-link"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn ${copied ? "is-copied" : ""}`}
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${CONTACT_EMAIL} to clipboard`}
                >
                  {copied ? (
                    <FiCheck size={14} aria-hidden="true" />
                  ) : (
                    <FiCopy size={14} aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <span className="visually-hidden" role="status" aria-live="polite">
                {copied
                  ? "Email address copied to clipboard."
                  : copyError
                    ? "Unable to copy email address."
                    : ""}
              </span>
            </div>

            <div className="contact-channel">
              <div className="contact-channel-head">
                <span className="contact-channel-label">GitHub</span>
                <span className="contact-channel-hint">Repositories &amp; source</span>
              </div>
              <div className="contact-channel-row">
                <a
                  className="contact-channel-link"
                  href="https://github.com/Sohail-AI-Architect"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub size={15} aria-hidden="true" />
                  github.com/Sohail-AI-Architect
                </a>
                <FiArrowUpRight
                  className="contact-channel-arrow"
                  size={16}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              className="input-field"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              className="input-field"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form">
            <label htmlFor="message">Message</label>
            <textarea
              className="textarea-field"
              id="message"
              name="message"
              rows={6}
              placeholder="Tell me about the project, timeline, and goals."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="contact-form-footer">
            <button className="button contact-submit" type="submit">
              Send message
            </button>
            <p className="contact-form-note">
              Opens your mail app with the message prefilled.
            </p>
          </div>

          {feedback && (
            <p
              className={`form-feedback ${
                status === "error"
                  ? "form-feedback-error"
                  : "form-feedback-success"
              }`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
