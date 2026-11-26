import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { FaMugHot } from "react-icons/fa";
import { clientWork } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Live websites"
          title="Selected Work"
          text="Products, company sites and client websites I’ve developed — open any card to visit the live site."
        />
        <div className="work-grid">
          {clientWork.map((item, i) => (
            <Reveal key={item.url} className="work-item" delay={(i % 3) * 100}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="card work-card">
                <div className="work-frame">
                  <div className="work-bar" aria-hidden="true">
                    <span className="work-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="work-url">{hostOf(item.url)}</span>
                  </div>
                  <div className="work-shot">
                    {item.image ? (
                      <img src={item.image} alt={`${item.title} website preview`} className="work-img" loading="lazy" width="960" height="600" />
                    ) : (
                      <div className="work-placeholder" aria-hidden="true">
                        <FaMugHot />
                        <span>{item.title}</span>
                      </div>
                    )}
                    <span className="work-visit">
                      Visit site <FiArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                  {item.featured && <span className="work-badge">Featured</span>}
                </div>
                <div className="work-body">
                  <span className="eyebrow">{item.label}</span>
                  <h3 className="work-title">
                    {item.title}
                    <FiArrowUpRight className="work-arrow" aria-hidden="true" />
                  </h3>
                  <p className="work-desc">{item.desc}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
