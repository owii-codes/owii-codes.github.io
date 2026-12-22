import { FiBriefcase, FiBookOpen, FiExternalLink } from "react-icons/fi";
import { experience } from "../data/experience.js";
import { profile } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader title="Experience & education">
          {profile.totalExperience} years of experience in total, {profile.yearsExperience} of them building production software.
        </SectionHeader>

        <ol className="timeline">
          {experience.map((e) => {
            const Icon = e.type === "education" ? FiBookOpen : FiBriefcase;
            return (
              <li key={`${e.org}-${e.period}`} className={`timeline__item reveal ${e.current ? "is-current" : ""}`}>
                <span className="timeline__dot" aria-hidden><Icon /></span>
                <article className="card timeline__card">
                  <header className="timeline__head">
                    <div>
                      <h3>{e.role}</h3>
                      <p className="timeline__org">
                        {e.link ? (
                          <a href={e.link} target="_blank" rel="noreferrer">
                            {e.org} <FiExternalLink aria-hidden />
                          </a>
                        ) : (
                          e.org
                        )}
                        <span className="muted"> · {e.place}</span>
                      </p>
                    </div>
                    <span className={`chip ${e.current ? "chip--accent" : ""}`}>{e.period}</span>
                  </header>
                  <ul className="timeline__points">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  {e.tags && (
                    <ul className="tags">
                      {e.tags.map((t) => <li key={t} className="tag">{t}</li>)}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
