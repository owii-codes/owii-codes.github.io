import { stack } from "../data/stack.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <SectionHeader eyebrow="Toolbox" title="Tech stack">
          The tools I reach for to take a product from idea to production.
        </SectionHeader>

        <div className="stack__grid">
          {stack.map((g) => (
            <div key={g.group} className="card stack__group reveal">
              <h3 className="card__title">{g.group}</h3>
              <ul className="stack__items">
                {g.items.map(({ name, icon: Icon }) => (
                  <li key={name} className="stack__item">
                    <Icon aria-hidden />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
