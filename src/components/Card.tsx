import React from "react";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "../app/styles/card.css";

interface PropsType {
  title: string;
  desc: string;
  img: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
}

const Card: React.FC<PropsType> = ({
  title,
  desc,
  img,
  tags,
  repoUrl,
  demoUrl,
}) => {
  return (
    <article className="card" data-aos="fade-up">
      <div className="card-image-wrap">
        <Image
          className="card-image"
          src={img}
          width={1280}
          height={800}
          sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 400px"
          alt={`${title} preview`}
        />
        <span
          className={`card-badge ${demoUrl ? "card-badge-live" : "card-badge-source"}`}
        >
          <span className="card-badge-dot" aria-hidden="true"></span>
          {demoUrl ? "Live Demo" : "Open Source"}
        </span>
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
        <div className="card-tags-wrap">
          {tags.map((el) => (
            <span className="card-tag" key={el}>
              {el}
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
              <FaExternalLinkAlt size={13} aria-hidden="true" />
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
            <FaGithub size={16} aria-hidden="true" />
            Source Code
          </a>
        </div>
      </div>
    </article>
  );
};

export default Card;
