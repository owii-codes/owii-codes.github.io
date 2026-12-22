import { profile } from "../data/profile.js";

/* global __BUILD_DATE__ */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name} · <span className="mono">@{profile.handle}</span>
        </p>
        <p className="muted">
          Built with React & Vite · Updated {__BUILD_DATE__}
        </p>
      </div>
    </footer>
  );
}
