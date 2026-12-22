import { FaHeart } from "react-icons/fa6";
import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__made">
          Made with <FaHeart className="footer__heart" aria-label="love" /> by Owais
        </p>
        <p className="muted">
          © {new Date().getFullYear()} · <span className="mono">@{profile.handle}</span>
        </p>
      </div>
    </footer>
  );
}
