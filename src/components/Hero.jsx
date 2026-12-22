import { FiArrowRight, FiFileText, FiMapPin } from "react-icons/fi";
import { profile, stats } from "../data/profile.js";
import Typewriter from "./Typewriter.jsx";
import Socials from "./Socials.jsx";
import photo from "../assets/creator.webp";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="pill reveal">
            <span className="pill__dot" aria-hidden />
            {profile.currentRole.title} @ {profile.currentRole.company}
          </p>

          <h1 className="hero__title reveal">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero__role reveal">
            <Typewriter words={profile.roles} />
          </p>

          <p className="hero__tagline reveal">{profile.tagline}</p>

          <div className="hero__cta reveal">
            <a href="#projects" className="btn btn--primary">
              View my work <FiArrowRight aria-hidden />
            </a>
            <a href={profile.resumePage} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <FiFileText aria-hidden /> View resume
            </a>
          </div>

          <div className="hero__meta reveal">
            <Socials />
            <span className="hero__location">
              <FiMapPin aria-hidden /> {profile.location}
            </span>
          </div>
        </div>

        <div className="hero__photo reveal">
          <div className="hero__photo-ring">
            <img src={photo} alt={`Portrait of ${profile.name}`} width="420" height="420" fetchPriority="high" />
          </div>
          <div className="hero__badge hero__badge--top">
            <strong>{profile.totalExperience}</strong> Years Experience
          </div>
          <div className="hero__badge hero__badge--bottom">
            <span className="mono">{"</>"}</span> Web · Mobile · AI
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.label}</dt>
              <dd className="gradient-text">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
