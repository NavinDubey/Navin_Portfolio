import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile, marquee } from "../data";
import { Magnetic, Typewriter } from "./ui";

const Phone3D = lazy(() => import("./Phone3D"));

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="grid-bg" />

      <div className="container hero-grid">
        <motion.div variants={container} initial="hidden" animate="show" className="hero-copy">
          <motion.span variants={item} className="pill">
            <span className="dot" /> Available for new projects
          </motion.span>

          <motion.h1 variants={item}>
            Hi, I'm <span className="grad">{profile.name}</span>
            <br />
            <Typewriter words={profile.roles} />
          </motion.h1>

          <motion.p variants={item} className="lead">
            {profile.tagline}
          </motion.p>

        <motion.div variants={item} className="cta-row">
          <Magnetic href="#projects">
            View my work <FiArrowRight />
          </Magnetic>
          <a
            className="btn btn-ghost"
            href={profile.resume}
            download="NavinDubeyResume.pdf"
          >
            <FiDownload /> Resume
          </a>
        </motion.div>

          <motion.div variants={item} className="hero-meta">
            <div className="socials">
              <a href={profile.github} aria-label="GitHub"><FiGithub /></a>
              <a href={profile.linkedin} aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
            <span className="loc">
              <FiMapPin /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-3d"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<div className="canvas-loader">Loading 3D…</div>}>
            <Phone3D />
          </Suspense>

          <motion.div
            className="float-chip chip-1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="chip-dot green" /> Kotlin 2.0
          </motion.div>
          <motion.div
            className="float-chip chip-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="chip-dot violet" /> Jetpack Compose
          </motion.div>
          <motion.div
            className="float-chip chip-3"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="chip-dot cyan" /> Flutter
          </motion.div>
        </motion.div>
      </div>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              {m} <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <motion.a
        href="#about"
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <span />
      </motion.a>
    </section>
  );
}
