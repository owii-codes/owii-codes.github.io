export default function SectionHeader({ eyebrow, title, children }) {
  return (
    <header className="section-header reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {children && <p className="section-lead">{children}</p>}
    </header>
  );
}
