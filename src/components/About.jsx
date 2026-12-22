import { FiAward, FiBriefcase, FiExternalLink, FiMapPin, FiZap } from "react-icons/fi";
import { about, certifications, profile } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader eyebrow="About" title="Engineer, builder, creator." />

        <div className="about__grid">
          <div className="about__text reveal">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <aside className="about__side">
            <div className="card facts reveal">
              <h3 className="card__title">Quick facts</h3>
              <ul>
                <li><FiBriefcase aria-hidden /> <span>{profile.currentRole.title} at <a href={profile.currentRole.url} target="_blank" rel="noreferrer"><strong>{profile.currentRole.companyFull}</strong> <FiExternalLink aria-hidden /></a></span></li>
                <li><FiZap aria-hidden /> <span>Building government-backed skilling, ERP and job platforms</span></li>
                <li><FiMapPin aria-hidden /> <span>{profile.location} · from {profile.hometown}</span></li>
              </ul>
            </div>

            <div className="card reveal">
              <h3 className="card__title"><FiAward aria-hidden /> Certifications</h3>
              <ul className="certs">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <span>{c.name}</span>
                    <small>{c.issuer}</small>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
