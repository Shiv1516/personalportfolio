import React, { useEffect, useRef, useState } from "react";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { FiArrowUpRight } from "react-icons/fi";
import { navLinks, profile } from "../data";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(navLinks[0].id);

  const progressRef = useRef(null);

  // Shadow + reading progress on scroll (progress updated via rAF, no re-render).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.setProperty("--progress", max > 0 ? Math.min(y / max, 1) : 0);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Close the drawer if the viewport grows to desktop size.
  useEffect(() => {
    const onResize = () => window.innerWidth > 1100 && setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img src={profile.logo} alt="" className="brand-img" width="44" height="44" />
          <span className="brand-name">{profile.shortName}</span>
        </a>

        <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
          <ul className="nav-list">
            {navLinks.map(({ id, label }, i) => (
              <li key={id} style={{ "--i": i }}>
                <a
                  href={`#${id}`}
                  className={`nav-link${active === id ? " is-active" : ""}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary nav-cta"
            onClick={closeMenu}
          >
            Resume <FiArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
        </button>
      </div>
      <span ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className={`nav-backdrop${menuOpen ? " is-open" : ""}`} onClick={closeMenu} aria-hidden="true" />
    </header>
  );
}

export default Header;
