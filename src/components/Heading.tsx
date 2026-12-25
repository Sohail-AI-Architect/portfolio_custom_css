import React from "react";
import "../app/styles/heading.css";

interface PropsType {
  title: string;
}

const Heading: React.FC<PropsType> = ({ title }) => {
  return (
    <div className="heading-container">
      <h2 className="heading-title">{title}</h2>
    </div>
  );
};

export default Heading;
