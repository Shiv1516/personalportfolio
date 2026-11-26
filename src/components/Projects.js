import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { FaCircleCheck } from "react-icons/fa6";
import { projects } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Featured projects"
          title="Products I’ve Built"
          text="Production platforms I’ve developed end-to-end — dashboards, ordering apps and delivery workflows used by real businesses."
        />
        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal as="article" key={project.name} className="card project-card" delay={(i % 2) * 120}>
              <div className="project-head">
                <span className="project-index">0{i + 1}</span>
                <div className="project-badges">
                  {project.status && (
                    <span className="status-badge">
                      <span className="dot" aria-hidden="true" /> {project.status}
                    </span>
                  )}
                  <span className="pill">{project.period}</span>
                </div>
              </div>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-summary">{project.summary}</p>

              {project.built && (
                <div className="built-box">
                  <p className="built-title">What I built</p>
                  <ul className="built-list">
                    {project.built.map((b) => (
                      <li key={b}>
                        <FaCircleCheck aria-hidden="true" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <ul className="bullet-list">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-link">
                  Visit {new URL(project.url).hostname} <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
              <ul className="tag-list project-tech">
                {project.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
