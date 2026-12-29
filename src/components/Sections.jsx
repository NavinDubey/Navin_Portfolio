import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiSmartphone, FiLayers, FiZap, FiExternalLink, FiMail, FiSend, FiMapPin,
  FiGithub, FiLinkedin, FiCheckCircle, FiBriefcase,
} from "react-icons/fi";
import { FaWhatsapp, FaGooglePlay  } from "react-icons/fa";
import { profile, stats, skills, projects, experience, services } from "../data";
import { Reveal, SectionHeading, Counter, TiltCard } from "./ui";

const serviceIcons = [FiSmartphone, FiLayers, FiZap];

/* ───────────────────────── About ───────────────────────── */
export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About me"
          title="Building Android experiences people love"
        />
        <div className="about-grid">
          <Reveal className="about-text">
            {profile.about.map((p, i) => (
              <p key={i} className="muted big">{p}</p>
            ))}
            <div className="services">
              {services.map((s, i) => {
                const Icon = serviceIcons[i];
                return (
                  <div className="service" key={s.title}>
                    <span className="icon-badge"><Icon /></span>
                    <div>
                      <h4>{s.title}</h4>
                      <p className="muted">{s.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <TiltCard className="stat glass" max={8}>
                  <div className="stat-num grad">
                    <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                  </div>
                  <div className="muted">{s.label}</div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Skills ───────────────────────── */
export function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Tech stack"
          title="Tools I use every day"
          subtitle="A modern Android toolbox, tuned for performance, testability and developer happiness."
        />
        <div className="skills-grid">
          {skills.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.name} delay={(i % 4) * 0.07}>
                <TiltCard className="skill glass" max={12}>
                  <div className="skill-top">
                    <span className="skill-icon" style={{ "--c": s.color }}>
                      <Icon />
                    </span>
                    {/* <span className="skill-level">{s.level}%</span> */}
                  </div>
                  <h4>{s.name}</h4>
                  {/* <div className="bar">
                    <motion.div
                      className="bar-fill"
                      style={{ background: `linear-gradient(90deg, ${s.color}, #3ddc84)` }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2 + (i % 4) * 0.08, ease: "easeOut" }}
                    />
                  </div> */}
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Projects ───────────────────────── */
export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Apps I've designed & shipped"
          subtitle="From fintech to fitness — production apps built for scale, security and delight."
        />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.1}>
              <TiltCard className="project glass" max={7}>
                <div
                  className="project-cover"
                  style={{ background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})` }}
                >
                  <div className="mini-phone">
                    <div className="mini-notch" />
                    <div className="mini-line w60" />
                    <div className="mini-card" />
                    <div className="mini-row"><i /><span /></div>
                    <div className="mini-row"><i /><span /></div>
                  </div>
                  <span className="project-cat">{p.category}</span>
                </div>
                <div className="project-body">
                  <div className="project-title">
                    <h3>{p.title}</h3>
                  </div>
                  <span className="live-badge">
                    <i className="live-dot" /> Live on Google Play
                  </span>
                  <p className="muted">{p.description}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="project-stat"><FiCheckCircle /> {p.stats}</div>
                  <a
                    className="play-btn"
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get ${p.title} on Google Play`}
                    >
                    <FaGooglePlay /> Get it on Google Play
                  </a>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Experience ───────────────────────── */
export function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container narrow">
        <SectionHeading eyebrow="Career" title="Where I've worked" />
        <div className="timeline">
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={0.05} className="tl-item">
              <span className="tl-dot"><FiBriefcase /></span>
              <div className="tl-card glass">
                <div className="tl-head">
                  <div>
                    <h3>{e.role}</h3>
                    <span className="grad strong">{e.company}</span>
                  </div>
                  <span className="period">{e.period}</span>
                </div>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
} 

/* ───────────────────────── Contact ───────────────────────── */
const WEB3FORMS_KEY = "4fa4354b-9064-45c3-8707-4878fce1776d";

export function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio enquiry from ${data.name}`,
        }),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact glass">
            <div className="contact-info">
              <span className="eyebrow">Contact</span>
              <h2>Let's build something great together</h2>
              <p className="muted big">
                Have an app idea, need a Compose migration, or want to join forces? My inbox is always open.
              </p>
              <ul className="contact-list">
                <li><span className="icon-badge"><FiMail /></span> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li><span className="icon-badge"><FiMapPin /></span> {profile.location}</li>
              </ul>
              <div className="socials">
                <a href={profile.github} aria-label="GitHub"><FiGithub /></a>
                <a href={profile.linkedin} aria-label="LinkedIn"><FiLinkedin /></a>
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
              </div>
            </div>

            <form className="contact-form" onSubmit={submit}>
              <label>
                <span>Name</span>
                <input name="name" required placeholder="Jane Doe" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" required placeholder="jane@company.com" />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" required placeholder="Tell me about your project…" />
              </label>
              {/* spam trap: hidden from people, bots tick it */}
              <input type="checkbox" name="botcheck" tabIndex="-1" style={{ display: "none" }} />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn btn-primary"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : status === "sent" ? (<><FiCheckCircle /> Message sent!</>) : (<>Send message <FiSend /></>)}
              </motion.button>

              {status === "error" && (
                <p className="muted" role="alert">
                  Couldn't send your message. Please email me at {profile.email}.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
