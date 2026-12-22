import { useEffect, useRef, useState } from "react";
import { FaYoutube, FaInstagram, FaPlay } from "react-icons/fa6";
import { FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import { articles, channels, reels, shorts } from "../data/content.js";
import SectionHeader from "./SectionHeader.jsx";

function BlockHeader({ icon: Icon, iconClass, title, note, href, cta }) {
  return (
    <div className="content__head reveal">
      <div className="content__title">
        <span className={`content__badge ${iconClass}`}><Icon aria-hidden /></span>
        <div>
          <h3>{title}</h3>
          <p className="muted">{note}</p>
        </div>
      </div>
      <a href={href} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
        {cta} <FiArrowUpRight aria-hidden />
      </a>
    </div>
  );
}

// Shows the thumbnail first; the YouTube player only loads when clicked.
function ShortCard({ short }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="reel reveal">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${short.id}?autoplay=1&rel=0&playsinline=1`}
          title={short.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className="reel__btn" onClick={() => setPlaying(true)} aria-label={`Play: ${short.title}`}>
          <img src={`/shorts/${short.id}.webp`} alt="" loading="lazy" decoding="async" />
          <span className="reel__play" aria-hidden><FaPlay /></span>
          <span className="reel__caption">
            <FaYoutube aria-hidden className="reel__brand reel__brand--yt" />
            {short.title}
          </span>
        </button>
      )}
    </div>
  );
}

// Loops a silent preview while visible; clicking opens the reel on Instagram.
function ReelCard({ reel }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.5 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <a className="reel reel__btn reveal" href={reel.url} target="_blank" rel="noreferrer" aria-label={`Watch on Instagram: ${reel.title}`}>
      <video
        ref={ref}
        src={`/reels/${reel.slug}.mp4`}
        poster={`/reels/${reel.slug}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      />
      <span className="reel__caption">
        <FaInstagram aria-hidden className="reel__brand reel__brand--ig" />
        {reel.title}
      </span>
      <span className="reel__cta" aria-hidden>Watch on Instagram <FiArrowUpRight /></span>
    </a>
  );
}

export default function Content() {
  return (
    <section id="content" className="section">
      <div className="container">
        <SectionHeader eyebrow="Creator" title="Tech content">
          I break down developer concepts in short videos and write about careers and engineering on Naukri Creator Hub.
        </SectionHeader>

        <div className="content__block">
          <BlockHeader icon={FaYoutube} iconClass="is-yt" title="YouTube Shorts" note="@owii_codes · tap to play here" href={channels.youtube} cta="More on YouTube" />
          <div className="reel-grid">
            {shorts.map((s) => <ShortCard key={s.id} short={s} />)}
          </div>
        </div>

        <div className="content__block">
          <BlockHeader icon={FaInstagram} iconClass="is-ig" title="Instagram Reels" note="@owii_codes · tap to watch on Instagram" href={channels.instagram} cta="More on Instagram" />
          <div className="reel-grid">
            {reels.map((r) => <ReelCard key={r.slug} reel={r} />)}
          </div>
        </div>

        <div className="content__block">
          <BlockHeader icon={FiBookOpen} iconClass="is-naukri" title="Naukri Creator Hub" note="Articles on careers, interviews & backend engineering" href={channels.naukri} cta="All articles" />
          <div className="articles">
            {articles.map((a) => (
              <a key={a.url} className="card article reveal" href={a.url} target="_blank" rel="noreferrer">
                <span className="chip chip--accent">{a.tag}</span>
                <h4>{a.title}</h4>
                <p>{a.excerpt}</p>
                <span className="article__more">Read on Naukri <FiArrowUpRight aria-hidden /></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
