import { FiArrowDown, FiAward, FiBriefcase, FiClock, FiExternalLink, FiMapPin, FiZap } from "react-icons/fi";
import { FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa6";
import creator from "../assets/creator.webp";
import { about, certifications, profile } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader title="Engineer, builder, creator." />

        <div className="about__grid">
          <div className="about__main">
            <div className="about__text reveal">
              {about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="card creator reveal">
              <img src={creator} alt={`${profile.name} as @${profile.handle}, tech creator`} width="200" height="200" loading="lazy" />
              <div className="creator__body">
                <h3>@{profile.handle}</h3>
                <p className="muted">
                  Short tech videos on YouTube & Instagram, and career articles on Naukri Creator Hub -
                  for a {profile.linkedinCommunity} LinkedIn community.
                </p>
                <div className="creator__links">
                  <a href={profile.socials.youtube} target="_blank" rel="noreferrer" className="icon-btn" aria-label="YouTube"><FaYoutube /></a>
                  <a href={profile.socials.instagram} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Instagram"><FaInstagram /></a>
                  <a href={profile.socials.facebook} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Facebook"><FaFacebook /></a>
                  <a href="#content" className="btn btn--ghost btn--sm">See my content <FiArrowDown aria-hidden /></a>
                </div>
              </div>
            </div>
          </div>

          <aside className="about__side">
            <div className="card facts reveal">
              <h3 className="card__title">Quick facts</h3>
              <ul>
                <li><FiBriefcase aria-hidden /> <span>{profile.currentRole.title} at <a href={profile.currentRole.url} target="_blank" rel="noreferrer"><strong>{profile.currentRole.companyFull}</strong> <FiExternalLink aria-hidden /></a></span></li>
                <li><FiZap aria-hidden /> <span>Building government-backed skilling, ERP, LMS, job and AI skill interview platforms</span></li>
                <li><FiClock aria-hidden /> <span><strong>{profile.totalExperience} years</strong> Total Experience · <strong>{profile.yearsExperience} years</strong> building production software</span></li>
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
