import React from "react";
import "../app/styles/heading.css";

interface PropsType {
  title: string;
  eyebrow?: string;
  description?: string;
}

const Heading: React.FC<PropsType> = ({ title, eyebrow, description }) => {
  return (
    <header className={`section-header ${description ? "section-header--split" : ""}`}>
      <div className="section-header-main">
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
};

export default Heading;
