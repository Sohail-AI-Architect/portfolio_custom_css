import React, { useState } from "react";
import { AiOutlineMail } from "react-icons/ai";
import { BsGithub } from "react-icons/bs";
import "../app/styles/contact.css";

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

    window.location.href = `mailto:sohailahmed34280@gmail.com?subject=${subject}&body=${body}`;
    setStatus("success");
    setFeedback(
      "Your email draft was opened in your mail app. This is a client-side demo form (no backend submission)."
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div id="contact" className="contact-container">
        <div className="contact-grid md:grid-cols-2">
          <div className="contact-space">
            <h2 className="contact-heading" data-aos="zoom-in-up">
              Get in touch
            </h2>
            <p className="contact-text" data-aos="zoom-in-up">
              Have a project or collaboration in mind? Send a message and I&apos;ll
              get back to you.
            </p>

            <div className="contact-flex" data-aos="zoom-in-up">
              <BsGithub size={30} aria-hidden="true" />
              <a
                href="https://github.com/Sohail-AI-Architect"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Sohail-AI-Architect
              </a>
            </div>
            <div className="contact-flex" data-aos="zoom-in-up">
              <AiOutlineMail size={30} aria-hidden="true" />
              <a href="mailto:sohailahmed34280@gmail.com">sohailahmed34280@gmail.com</a>
            </div>
          </div>

          <div className="contact-space">
            <div className="form" data-aos="zoom-in-up">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                className="input-field"
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form" data-aos="zoom-in-up">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="input-field"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form" data-aos="zoom-in-up">
              <label htmlFor="message">Message</label>
              <textarea
                className="textarea-field"
                id="message"
                name="message"
                rows={8}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button className="button" data-aos="zoom-in-up" type="submit">
              Send message
            </button>
            {feedback && (
              <p
                className={`form-feedback ${status === "error" ? "form-feedback-error" : "form-feedback-success"}`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
};

export default Contact;
