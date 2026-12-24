import React from "react";
import Image from "next/image";
import "../app/styles/card.css";

interface PropsType {
  title: string;
  desc: string;
  img: string;
  tags: string[];
}

const Card: React.FC<PropsType> = ({ title, desc, img, tags }) => {
  return (
    <article className="card" data-aos="fade-up">
      <div className="card-image-wrap">
        <Image
          className="card-image"
          src={img}
          width={600}
          height={420}
          alt={title}
        />
        <div className="card-overlay">
          <a
            className="card-overlay-btn"
            href="https://github.com/Sohail-AI-Architect?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live / Repos
          </a>
          <a
            className="card-overlay-btn card-overlay-btn-secondary"
            href="https://github.com/Sohail-AI-Architect"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code / GitHub
          </a>
        </div>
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
      </div>
    </article>
  );
};

export default Card;
