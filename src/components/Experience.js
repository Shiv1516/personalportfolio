import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { experience, education } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="3+ years of experience"
          title="Work Experience"
          text="From frontend delivery for agency clients to building full-stack SaaS products."
        />

        <ol className="timeline">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} className="timeline-item" variant="left" delay={i * 80}>
              <span className="timeline-dot" aria-hidden="true" />
              <article className="card job-card">
                <header className="job-head">
                  <div>
                    <h3 className="card-title">{job.role}</h3>
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer" className="job-company job-link">
                        {job.company} <FiArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="job-company">{job.company}</p>
                    )}
                  </div>
                  <div className="job-meta">
                    <span className="pill">{job.period}</span>
                    <span className="job-location">{job.location}</span>
                  </div>
                </header>
                <ul className="bullet-list">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>

        <Reveal className="card edu-card">
          <span className="skill-icon">
            <FaGraduationCap aria-hidden="true" />
          </span>
          <div className="edu-body">
            <p className="eyebrow">Education</p>
            <h3 className="card-title">{education.degree}</h3>
            <p className="job-company">{education.school}</p>
          </div>
          <div className="job-meta">
            <span className="pill">{education.score}</span>
            <span className="job-location">{education.period}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Experience;
