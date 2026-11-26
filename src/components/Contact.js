import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { FaArrowRight } from "react-icons/fa6";
import { profile, emailjsConfig } from "../data";
import { socialIcons } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const emptyForm = { name: "", phone: "", email: "", subject: "", message: "" };

function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    emailjs
      .sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, formRef.current, emailjsConfig.publicKey)
      .then(
        () => {
          setStatus("success");
          setForm(emptyForm);
        },
        () => setStatus("error")
      );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s Work Together"
          text="Open to full-time Software Engineer and Full-Stack Developer roles. Send a message and I’ll get back to you soon."
        />

        <div className="contact-grid">
          <Reveal className="card contact-card" variant="left">
            <div className="contact-img-wrap">
              <img src="/images/contact.png" alt="" className="contact-img" loading="lazy" />
            </div>
            <h3 className="card-title">{profile.name}</h3>
            <p className="job-company">{profile.title}</p>
            <ul className="contact-list">
              <li>
                <span>Phone</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>Location</span>
                <p>{profile.location}</p>
              </li>
            </ul>
            <p className="eyebrow">Find me on</p>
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

          <Reveal variant="right" className="contact-form-wrap">
            <form ref={formRef} className="card contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name-field">Your name</label>
                  <input
                    id="name-field"
                    name="name-field"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                  />
                </div>
                <div className="field">
                  <label htmlFor="number-field">Phone number</label>
                  <input
                    id="number-field"
                    name="number_field"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[+0-9 ()-]{7,20}"
                    title="Enter a valid phone number"
                    required
                    value={form.phone}
                    onChange={update("phone")}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email-field">Email</label>
                <input
                  id="email-field"
                  name="email_field"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                />
              </div>
              <div className="field">
                <label htmlFor="subject-field">Subject</label>
                <input
                  id="subject-field"
                  name="subject_field"
                  type="text"
                  required
                  value={form.subject}
                  onChange={update("subject")}
                />
              </div>
              <div className="field">
                <label htmlFor="message-field">Your message</label>
                <textarea
                  id="message-field"
                  name="message"
                  rows="7"
                  required
                  value={form.message}
                  onChange={update("message")}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"} <FaArrowRight aria-hidden="true" />
              </button>
              <p className={`form-status form-status--${status}`} role="status" aria-live="polite">
                {status === "success" && "Thanks! Your message has been sent — I’ll reply soon."}
                {status === "error" && (
                  <>
                    Something went wrong. Please try again or email me at{" "}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
