import React, { useMemo, useState } from "react";
import { expertise, skillCategories, skills } from "../data";
import { techIcons } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ALL = "all";

function Skills() {
  const [active, setActive] = useState(ALL);

  const tabs = useMemo(
    () => [
      { id: ALL, label: "All", count: skills.length },
      ...skillCategories.map((c) => ({ ...c, count: skills.filter((s) => s.cat === c.id).length })),
    ],
    []
  );

  const visible = active === ALL ? skills : skills.filter((s) => s.cat === active);
  const labelOf = (id) => skillCategories.find((c) => c.id === id)?.label;

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="What I work with"
          title="Skills & Expertise"
          text="A full-stack toolkit for shipping secure, AI-ready web apps and SaaS products — from UI to APIs, databases and deployment."
        />

        <div className="expertise-grid">
          {expertise.map((item, i) => {
            const Icon = techIcons[item.icon];
            return (
              <Reveal key={item.title} className="card expertise-card" delay={i * 90}>
                <span className="skill-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="card-title">{item.title}</h3>
                <p className="expertise-text">{item.text}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="skill-tabs" role="tablist" aria-label="Skill categories">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`skill-tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls="skill-panel"
              className={`skill-tab${active === tab.id ? " is-active" : ""}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
              <span className="skill-tab-count">{tab.count}</span>
            </button>
          ))}
        </Reveal>

        <ul
          key={active}
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${active}`}
          className="skill-tiles"
          data-testid="skill-panel"
        >
          {visible.map((skill, i) => {
            const Icon = techIcons[skill.icon];
            return (
              <li
                key={`${skill.cat}-${skill.name}`}
                className="skill-tile"
                style={{ "--brand": skill.color, "--i": i }}
              >
                <span className="skill-tile-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="skill-tile-text">
                  <span className="skill-tile-name">{skill.name}</span>
                  {active === ALL && <span className="skill-tile-cat">{labelOf(skill.cat)}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Skills;
