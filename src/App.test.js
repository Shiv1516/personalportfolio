import fs from "fs";
import path from "path";
import React from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import emailjs from "emailjs-com";
import App from "./App";
import { profile, skills, skillCategories, projects, clientWork, experience } from "./data";
import { techIcons, socialIcons } from "./components/Icons";

jest.mock("emailjs-com", () => ({ sendForm: jest.fn() }));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container;
let root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.clearAllMocks();
});

const $ = (sel) => container.querySelector(sel);
const $$ = (sel) => Array.from(container.querySelectorAll(sel));
const click = (el) => act(() => el.dispatchEvent(new MouseEvent("click", { bubbles: true })));
const type = (el, value) => {
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set;
  act(() => {
    setter.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

describe("page structure", () => {
  test("renders every section linked from the nav", () => {
    ["home", "skills", "experience", "projects", "work", "contact"].forEach((id) => {
      expect(document.getElementById(id)).not.toBeNull();
      expect($(`.nav-link[href="#${id}"]`)).not.toBeNull();
    });
  });

  test("shows name, email and phone with working mailto/tel links", () => {
    expect(container.textContent).toContain(profile.name);
    expect($$(`a[href="mailto:${profile.email}"]`).length).toBeGreaterThanOrEqual(3);
    expect($$(`a[href="${profile.phoneHref}"]`).length).toBeGreaterThanOrEqual(3);
  });

  test("resume link points at the configured Drive file", () => {
    const links = $$(`a[href="${profile.resumeUrl}"]`);
    expect(links.length).toBeGreaterThanOrEqual(2);
  });

  test("every external link opens safely in a new tab", () => {
    $$('a[href^="http"]').forEach((a) => {
      expect(a.getAttribute("target")).toBe("_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    });
  });

  test("footer shows the current year", () => {
    expect($(".footer-copy").textContent).toContain(String(new Date().getFullYear()));
  });
});

describe("skills section", () => {
  test("All tab lists every skill", () => {
    expect($$(".skill-tile").length).toBe(skills.length);
    expect($('[role="tab"][aria-selected="true"]').textContent).toMatch(/^All/);
  });

  test("each category tab filters the tiles", () => {
    skillCategories.forEach((cat) => {
      const tab = $(`#skill-tab-${cat.id}`);
      click(tab);
      expect(tab.getAttribute("aria-selected")).toBe("true");
      const names = $$(".skill-tile-name").map((n) => n.textContent);
      const expected = skills.filter((s) => s.cat === cat.id).map((s) => s.name);
      expect(names).toEqual(expected);
    });
  });

  test("includes the key requested skills", () => {
    const names = skills.map((s) => s.name).join(" | ");
    [
      "React.js", "Next.js", "Angular", "Remix", "Tailwind CSS", "Material UI", "Material Icons",
      "Framer Motion", "Express.js", "MongoDB", "PostgreSQL", "Prisma", "GraphQL", "REST APIs",
      "Authentication", "Authorization", "Encryption & Decryption", "Claude API", "AI Agents",
      "Vercel", "Netlify", "AWS", "Git",
    ].forEach((s) => expect(names).toContain(s));
  });
});

describe("mobile menu", () => {
  test("toggle opens and a nav link closes it", () => {
    const toggle = $(".menu-toggle");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect($("#site-nav").classList.contains("is-open")).toBe(true);
    expect(document.body.classList.contains("no-scroll")).toBe(true);

    click($('.nav-link[href="#projects"]'));
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.body.classList.contains("no-scroll")).toBe(false);
  });

  test("Escape key closes the menu", () => {
    click($(".menu-toggle"));
    act(() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })));
    expect($(".menu-toggle").getAttribute("aria-expanded")).toBe("false");
  });
});

describe("contact form", () => {
  const fill = () => {
    type($("#name-field"), "Recruiter");
    type($("#number-field"), "+91 9999999999");
    type($("#email-field"), "hr@example.com");
    type($("#subject-field"), "Interview");
    type($("#message-field"), "Hello!");
  };
  const submit = async () => {
    await act(async () => {
      $(".contact-form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
  };

  test("success: sends via EmailJS, confirms and clears the form", async () => {
    emailjs.sendForm.mockResolvedValue({ status: 200 });
    fill();
    await submit();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    expect($(".form-status").textContent).toMatch(/sent/i);
    expect($("#name-field").value).toBe("");
  });

  test("failure: shows an error and keeps what the user typed", async () => {
    emailjs.sendForm.mockRejectedValue(new Error("network"));
    fill();
    await submit();
    expect($(".form-status").textContent).toMatch(/went wrong/i);
    expect($("#name-field").value).toBe("Recruiter");
  });

  test("phone field accepts + and leading zeros", () => {
    expect($("#number-field").getAttribute("type")).toBe("tel");
  });
});

describe("content integrity", () => {
  const publicDir = path.join(__dirname, "..", "public");

  test("every referenced image exists in /public", () => {
    const images = [profile.photo, profile.logo, "/images/contact.png", ...clientWork.map((w) => w.image).filter(Boolean)];
    images.forEach((img) => expect(fs.existsSync(path.join(publicDir, img))).toBe(true));
  });

  test("every skill and social icon key resolves to a real icon", () => {
    skills.forEach((s) => expect(techIcons[s.icon]).toBeDefined());
    profile.socials.forEach((s) => expect(socialIcons[s.icon]).toBeDefined());
  });

  test("every project and work URL is a valid https link", () => {
    [...projects.map((p) => p.url).filter(Boolean), ...clientWork.map((w) => w.url), ...experience.map((e) => e.url).filter(Boolean)].forEach(
      (u) => expect(new URL(u).protocol).toBe("https:")
    );
  });
});
