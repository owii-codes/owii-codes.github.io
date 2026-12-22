import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a href="#home" className={`to-top icon-btn ${visible ? "is-visible" : ""}`} aria-label="Back to top" tabIndex={visible ? 0 : -1}>
      <FiArrowUp />
    </a>
  );
}
