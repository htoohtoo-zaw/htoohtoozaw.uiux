import { useState } from "react";
import { ArrowUp, ArrowUpRight, Copy, Check } from "lucide-react";
import { profile as p } from "./data/profile";
import { site as s } from "./data/site";

export function About() {
  return (
    <>
      <section className="wrap" id="why-hire-me">
        <div className="split">
          <div>
            <h2>
              <em>02</em>
              {p.heading}
            </h2>
            <p>{p.intro}</p>
          </div>
          <div>
            {p.reasons.map(({ title, proof }, i) => (
              <div className="reason" key={title}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <div>
                  <h3>{title}</h3>
                  <p>{proof}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="skills">
          <h3>{p.skillsTitle}</h3>
          <div className="row">
            {p.skills.map((skill) => (
              <small key={skill}>{skill}</small>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap" id="experience">
        <h2>
          <em>03</em>
          {p.experience}
        </h2>
        {p.jobs.map((job) => (
          <div key={job.dates} className="split job">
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
          </div>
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
        <h2>
          <em>04</em>
          {s.contact}
        </h2>
        <div className="row email">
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
        </div>
        <div className="row">
          {/\d/.test(s.phone) ? (
            <a href={"tel:" + s.phone.replace(/[^+\d]/g, "")}>{s.phone}</a>
          ) : (
            s.phone
          )}
          <span>{s.location}</span>
        </div>
        <div className="row socials">
          {s.socials.map(({ label, url }) =>
            url ? (
              <a key={label} href={url}>
                {label}
                <ArrowUpRight />
              </a>
            ) : (
              <span key={label}>[{label}]</span>
            ),
          )}
        </div>
        <div className="row credits">
          <span>
            © {new Date().getFullYear()} {s.name}
          </span>
          <span>{s.credit}</span>
          <a href="#main">
            {s.top}
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
