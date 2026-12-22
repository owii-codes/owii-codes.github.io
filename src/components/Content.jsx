import { Children, useCallback, useEffect, useRef, useState } from "react";
import { FaYoutube, FaInstagram, FaPlay } from "react-icons/fa6";
import { FiArrowUpRight, FiBookOpen, FiChevronLeft, FiChevronRight } from "react-icons/fi";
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

// On phones and tablets (<= 900px) the row becomes a carousel: it advances on its
// own every few seconds while on screen, pauses while the visitor touches it or a
// Short is playing, and has previous/next buttons and dots. Desktop keeps the grid.
const MOBILE = "(max-width: 900px)";
const AUTO_MS = 3500;

function Carousel({ label, children }) {
  const track = useRef(null);
  const holdUntil = useRef(0);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE).matches);
  const count = Children.count(children);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = useCallback((i) => {
    const el = track.current;
    if (!el) return;
    const n = (i + count) % count;
    const items = el.children;
    el.scrollTo({ left: items[n].offsetLeft - items[0].offsetLeft, behavior: "smooth" });
  }, [count]);

  // Work out which card is in front from the scroll position.
  const onScroll = () => {
    const el = track.current;
    const items = el.children;
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) return setActive(count - 1);
    const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1;
    setActive(Math.round(el.scrollLeft / step));
  };

  // A touch or button press holds autoplay back for a while.
  const hold = () => { holdUntil.current = Date.now() + 8000; };

  useEffect(() => {
    if (!mobile || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = track.current;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.6 });
    io.observe(el);
    const timer = setInterval(() => {
      if (!visible || Date.now() < holdUntil.current || el.querySelector("iframe")) return;
      go(active + 1);
    }, AUTO_MS);
    return () => { clearInterval(timer); io.disconnect(); };
  }, [mobile, active, go]);

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="reel-grid" ref={track} onScroll={onScroll} onPointerDown={hold} onFocus={hold}>
        {children}
      </div>
      <div className="carousel__controls">
        <button type="button" className="icon-btn" aria-label="Previous" onClick={() => { hold(); go(active - 1); }}>
          <FiChevronLeft />
        </button>
        <div className="carousel__dots">
          {Children.map(children, (_, i) => (
            <button
              type="button"
              className={`carousel__dot ${i === active ? "is-active" : ""}`}
              aria-label={`Go to item ${i + 1}`}
              aria-current={i === active}
              onClick={() => { hold(); go(i); }}
            />
          ))}
        </div>
        <button type="button" className="icon-btn" aria-label="Next" onClick={() => { hold(); go(active + 1); }}>
          <FiChevronRight />
        </button>
      </div>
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
        <SectionHeader title="Tech content">
          I break down developer concepts in short videos and write about careers and engineering on Naukri Creator Hub.
        </SectionHeader>

        <div className="content__block">
          <BlockHeader icon={FaYoutube} iconClass="is-yt" title="YouTube Shorts" note="@owii_codes" href={channels.youtube} cta="More on YouTube" />
          <Carousel label="YouTube Shorts">
            {shorts.map((s) => <ShortCard key={s.id} short={s} />)}
          </Carousel>
        </div>

        <div className="content__block">
          <BlockHeader icon={FaInstagram} iconClass="is-ig" title="Instagram Reels" note="@owii_codes" href={channels.instagram} cta="More on Instagram" />
          <Carousel label="Instagram Reels">
            {reels.map((r) => <ReelCard key={r.slug} reel={r} />)}
          </Carousel>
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
