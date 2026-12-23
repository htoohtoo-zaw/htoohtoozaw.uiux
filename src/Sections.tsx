import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Component,
  Copy,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import { profile as p } from "./data/profile";
import { site as s } from "./data/site";
import {
  easeOutExpo,
  Reveal,
  staggerContainer,
  staggerItem,
  viewOnce,
} from "./Motion";

function SkillIcon({ name }: { name: string }) {
  switch (name.toLowerCase()) {
    case "figma":
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path
            fill="#F24E1E"
            d="M8.67 2H12v6.67H8.67a3.33 3.33 0 1 1 0-6.67Z"
          />
          <path
            fill="#FF7262"
            d="M12 2h3.33a3.33 3.33 0 1 1 0 6.67H12V2Z"
          />
          <path
            fill="#A259FF"
            d="M8.67 8.67H12v6.66H8.67a3.33 3.33 0 1 1 0-6.66Z"
          />
          <path
            fill="#1ABCFE"
            d="M15.33 8.67a3.33 3.33 0 1 1 0 6.66 3.33 3.33 0 0 1 0-6.66Z"
          />
          <path
            fill="#0ACF83"
            d="M8.67 15.33H12v3.34a3.33 3.33 0 1 1-3.33-3.34Z"
          />
        </svg>
      );
    case "figjam":
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#9747FF" />
          <path
            d="M6.5 15.5c1.5-5.5 3.6-5.5 4.8-.5 1.1 4.4 3.2 4.1 6.2-6"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "prototyping":
      return <Workflow size={26} strokeWidth={1.9} aria-hidden="true" />;
    case "user research":
      return <Users size={26} strokeWidth={1.9} aria-hidden="true" />;
    case "design systems":
      return <Component size={26} strokeWidth={1.9} aria-hidden="true" />;
    case "usability testing":
      return <ClipboardCheck size={26} strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Sparkles size={26} strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function About() {
  return (
    <>
      <section className="wrap" id="why-hire-me">
        <div className="split">
          <Reveal>
            <h2>
              <em>02</em>
              {p.heading}
            </h2>
            <p>{p.intro}</p>
          </Reveal>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            {p.reasons.map(({ title, proof }, i) => (
              <motion.div
                className="reason"
                key={title}
                variants={staggerItem}
              >
                <em>{String(i + 1).padStart(2, "0")}</em>
                <div>
                  <h3>{title}</h3>
                  <p>{proof}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="skills">
          <Reveal>
            <h3>{p.skillsTitle}</h3>
          </Reveal>
          <motion.ul
            className="skills-grid"
            aria-label={p.skillsTitle}
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            {p.skills.map((skill) => (
              <motion.li
                className="skill-item"
                key={skill}
                title={skill}
                variants={staggerItem}
              >
                <span className="skill-icon">
                  <SkillIcon name={skill} />
                </span>
                <span className="skill-label">{skill}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
      <section className="wrap" id="experience">
        <Reveal>
          <h2>
            <em>03</em>
            {p.experience}
          </h2>
        </Reveal>
        {p.jobs.map((job, i) => (
          <motion.div
            key={job.dates}
            className="split job"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewOnce}
            transition={{
              duration: 0.55,
              delay: i * 0.08,
              ease: easeOutExpo,
            }}
          >
            <small>{job.dates}</small>
            <div>
              <h3>{job.role}</h3>
              <p>
                {job.company} · {job.location}
              </p>
              <ul>
                {job.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </section>
    </>
  );
}

export function Contact() {
  const [message, setMessage] = useState("");
  const emailReady = s.email.includes("@");
  async function copy() {
    try {
      await navigator.clipboard.writeText(s.email);
      setMessage(s.copied);
    } catch {
      setMessage(s.failed);
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <Reveal>
          <h2>
            <em>04</em>
            {s.contact}
          </h2>
        </Reveal>
        <Reveal className="row email" delay={0.06}>
          {emailReady ? (
            <a href={"mailto:" + s.email}>{s.email}</a>
          ) : (
            <span>{s.email}</span>
          )}
          <button
            disabled={!emailReady}
            aria-label={s.copy}
            onClick={copy}
            onBlur={() => setMessage("")}
          >
            {message === s.copied ? <Check /> : <Copy />}
          </button>
          <span role="status">{message}</span>
        </Reveal>
        <Reveal className="row" delay={0.1}>
          {/\d/.test(s.phone) ? (
            <a href={"tel:" + s.phone.replace(/[^+\d]/g, "")}>{s.phone}</a>
          ) : (
            s.phone
          )}
          <span>{s.location}</span>
        </Reveal>
        <Reveal className="row socials" delay={0.14}>
          {s.socials.map(({ label, url }) =>
            url ? (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
                <ArrowUpRight />
              </a>
            ) : (
              <span key={label}>[{label}]</span>
            ),
          )}
        </Reveal>
        <Reveal className="row credits" delay={0.18} y={14}>
          <span>
            © {new Date().getFullYear()} {s.name}
          </span>
          {s.credit && <span>{s.credit}</span>}
          <a href="#main">
            {s.top}
            <ArrowUp />
          </a>
        </Reveal>
      </div>
    </footer>
  );
}
