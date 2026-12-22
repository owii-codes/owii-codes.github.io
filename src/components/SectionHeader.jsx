export default function SectionHeader({ title, children }) {
  return (
    <header className="section-header reveal">
      <h2 className="section-title">{title}</h2>
      {children && <p className="section-lead">{children}</p>}
    </header>
  );
}
