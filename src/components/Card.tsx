"use client";

import React from "react";
import Image from "next/image";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import "../app/styles/card.css";

export type CardSize = "wide" | "featured" | "tile";

interface PropsType {
  title: string;
  desc: string;
  img: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  size: CardSize;
  index: number;
}

const Card: React.FC<PropsType> = ({
  title,
  desc,
  img,
  tags,
  repoUrl,
  demoUrl,
  size,
  index,
}) => {
  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(event.clientX - rect.left)}px`);
    card.style.setProperty("--my", `${Math.round(event.clientY - rect.top)}px`);
  };

  const imageSizes =
    size === "tile"
      ? "(max-width: 700px) 100vw, (max-width: 1199px) 50vw, 300px"
      : "(max-width: 700px) 100vw, (max-width: 1199px) 50vw, 720px";

  return (
    <article className={`card card--${size}`} onMouseMove={handleMouseMove}>
      <div className="card-image-wrap">
        <Image
          className="card-image"
          src={img}
          width={1280}
          height={800}
          sizes={imageSizes}
          alt={`${title} project preview`}
        />
        <div className="card-image-overlay" aria-hidden="true"></div>
        <span
          className={`card-badge ${demoUrl ? "card-badge-live" : "card-badge-source"}`}
        >
          <span className="card-badge-dot" aria-hidden="true"></span>
          {demoUrl ? "Live Demo" : "Open Source"}
        </span>
        <span className="card-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
        <div className="card-tags-wrap">
          {tags.map((tag) => (
            <span className="card-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="card-links">
          {demoUrl && (
            <a
              className="card-link card-link-primary"
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live demo in a new tab`}
            >
              <FiExternalLink size={13} aria-hidden="true" />
              Live Demo
            </a>
          )}
          <a
            className="card-link card-link-secondary"
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} source code on GitHub in a new tab`}
          >
            <FiGithub size={13} aria-hidden="true" />
            Source Code
          </a>
        </div>
      </div>
    </article>
  );
};

export default Card;
