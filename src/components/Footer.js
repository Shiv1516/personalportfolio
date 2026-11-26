import React from "react";
import { FiArrowUp } from "react-icons/fi";
import { FaEnvelope, FaPhone } from "react-icons/fa6";
import { navLinks, profile } from "../data";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#home" className="brand">
          <img src={profile.logo} alt="" className="brand-img" width="44" height="44" />
          <span className="brand-name">{profile.shortName}</span>
        </a>
        <ul className="footer-links">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#home" className="social-btn" aria-label="Back to top">
          <FiArrowUp aria-hidden="true" />
        </a>
      </div>
      <div className="container footer-contact">
        <a href={`mailto:${profile.email}`} className="contact-chip">
          <FaEnvelope aria-hidden="true" /> {profile.email}
        </a>
        <a href={profile.phoneHref} className="contact-chip">
          <FaPhone aria-hidden="true" /> {profile.phone}
        </a>
      </div>
      <p className="container footer-copy">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
