import React from "react";
import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, text }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </Reveal>
  );
}

export default SectionHeading;
