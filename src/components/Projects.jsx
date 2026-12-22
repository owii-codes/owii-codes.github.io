import { useState } from "react";
import { FiArrowUpRight, FiGithub, FiLock, FiClock, FiChevronDown } from "react-icons/fi";
import { projects } from "../data/projects.js";
import SectionHeader from "./SectionHeader.jsx";

const TABS = [
  { id: "work", label: "Professional" },
  { id: "personal", label: "Personal" },
];

const STATUS = {
  live: { label: "Live", cls: "status--live" },
  private: { label: "Private", cls: "status--private", icon: FiLock },
  soon: { label: "Coming soon", cls: "status--soon", icon: FiClock },
};

function Thumb({ project }) {
  const [failed, setFailed] = useState(false);
  const src = project.image;

  if (!src || failed) {
    const initials =
      project.initials ||
      project.title.split(/\s+/).filter((w) => /^\w/.test(w)).map((w) => w[0]).join("").slice(0, 3);
    return (
      <div className="project__thumb project__thumb--placeholder" aria-hidden>
        <span>{initials}</span>
      </div>
    );
  }
  return (
    <div className="project__thumb">
      <img src={src} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
    </div>
  );
}

// Every card renders the same 8 slots in the same order. The card is a CSS
// subgrid, so each slot lines up with the same slot in the neighbouring cards.
function ProjectCard({ project }) {
  const status = project.status && STATUS[project.status];
  const StatusIcon = status?.icon;
  const hasLinks = project.live || project.code;

  return (
    <article className="card project reveal">
      <Thumb project={project} />

      <div className="project__meta">
        <span className="project__org">{project.org || "Personal project"}</span>
        {status && (
          <span className={`status ${status.cls}`}>
            {StatusIcon ? <StatusIcon aria-hidden /> : <span className="status__dot" aria-hidden />}
            {status.label}
          </span>
        )}
      </div>

      <h3 className="project__title">{project.title}</h3>
      <p className="project__subtitle">{project.subtitle}</p>
      <p className="project__desc">{project.description}</p>

      <div className="metrics">
        {project.metrics && (
          <dl className={`metrics__grid metrics__grid--${project.metrics.length}`}>
            {project.metrics.map(([value, label]) => (
              <div key={label} className="metrics__item">
                <dt>{label.charAt(0).toUpperCase() + label.slice(1)}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {project.metricsNote && (
          <p className="metrics__note"><span className="status__dot" aria-hidden /> {project.metricsNote}</p>
        )}
      </div>

      <ul className="tags project__tags">
        {project.stack.map((t) => <li key={t} className="tag">{t}</li>)}
      </ul>

      <div className="project__links">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
            Live site <FiArrowUpRight aria-hidden />
          </a>
        )}
        {project.code && (
          <a href={project.code} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
            <FiGithub aria-hidden /> Code
          </a>
        )}
        {!hasLinks && (
          <span className="btn btn--ghost btn--sm project__nolink" aria-disabled="true">
            {project.status === "soon" ? <><FiClock aria-hidden /> Coming soon</> : <><FiLock aria-hidden /> Private</>}
          </span>
        )}
      </div>
    </article>
  );
}

// Masai School bootcamp builds (2022) are hidden; set to true to show them again.
const SHOW_BOOTCAMP = false;

function EarlierCard({ project }) {
  return (
    <article className="earlier__item">
      <div>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <p className="earlier__stack mono">{project.stack.join(" · ")}</p>
      </div>
      <div className="earlier__links">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="icon-btn" aria-label={`${project.title} live site`}>
            <FiArrowUpRight />
          </a>
        )}
        {project.code && (
          <a href={project.code} target="_blank" rel="noreferrer" className="icon-btn" aria-label={`${project.title} source code`}>
            <FiGithub />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [tab, setTab] = useState("work");
  const shown = projects.filter((p) => p.category === tab);
  const earlier = projects.filter((p) => p.category === "earlier");

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader eyebrow="Selected work" title="Projects">
          Production platforms for companies and clients, plus products I build on my own.
        </SectionHeader>

        <div className="tabs reveal" role="tablist" aria-label="Project category">
          {TABS.map((t) => {
            const count = projects.filter((p) => p.category === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`tabs__btn ${tab === t.id ? "is-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label} <span className="tabs__count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects__grid" role="tabpanel">
          {shown.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>

        {SHOW_BOOTCAMP && (
        <details className="earlier reveal">
          <summary>
            <span>
              <strong>Masai School bootcamp</strong>
              <span className="muted"> — {earlier.length} full stack builds · 2022</span>
            </span>
            <FiChevronDown className="earlier__chevron" aria-hidden />
          </summary>
          <div className="earlier__grid">
            {earlier.map((p) => <EarlierCard key={p.title} project={p} />)}
          </div>
        </details>
        )}
      </div>
    </section>
  );
}
