import React, { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { FaLocationDot, FaEnvelope, FaPhone } from "react-icons/fa6";
import { profile, stats } from "../data";
import { socialIcons } from "./Icons";
import Reveal from "./Reveal";

const TYPE_SPEED = 90;
const DELETE_SPEED = 45;
const HOLD_TIME = 1600;

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let delay = deleting ? DELETE_SPEED : TYPE_SPEED;
    if (!deleting && text === word) delay = HOLD_TIME;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <Reveal as="p" className="eyebrow" delay={0}>
            Welcome to my world
          </Reveal>
          <Reveal as="h1" className="hero-title" delay={100}>
            Hi, I’m <span className="accent">{profile.name}</span>
            <span className="hero-role">
              a <span className="typed">{typed}</span>
              <span className="caret" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal as="p" className="hero-summary" delay={200}>
            {profile.summary}
          </Reveal>
          <Reveal className="hero-actions" delay={300}>
            <a href="#contact" className="btn btn-primary">
              Hire me
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              View resume <FiArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="hero-contact" delay={350}>
            <a href={`mailto:${profile.email}`} className="contact-chip">
              <FaEnvelope aria-hidden="true" /> {profile.email}
            </a>
            <a href={profile.phoneHref} className="contact-chip">
              <FaPhone aria-hidden="true" /> {profile.phone}
            </a>
          </Reveal>
          <Reveal className="hero-meta" delay={400}>
            <span className="hero-location">
              <FaLocationDot aria-hidden="true" /> {profile.location}
            </span>
            <ul className="social-list">
              {profile.socials.map(({ label, url, icon }) => {
                const Icon = socialIcons[icon];
                return (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label={label}>
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal className="hero-visual" variant="zoom" delay={200}>
          <div className="hero-photo-frame">
            <span className="hero-ring" aria-hidden="true" />
            <img src={profile.photo} alt={profile.name} className="hero-photo" width="864" height="1156" />
            <span className="hero-badge hero-badge--top">
              <strong>3+</strong> Years exp.
            </span>
            <span className="hero-badge hero-badge--bottom">
              <span className="dot" aria-hidden="true" /> Open to opportunities
            </span>
          </div>
        </Reveal>
      </div>

      <div className="container">
        <ul className="stats">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} className="stat card" delay={i * 90}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
