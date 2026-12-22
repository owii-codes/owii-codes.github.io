import { useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { FiGithub } from "react-icons/fi";
import { profile } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";

const ACCOUNTS = [
  { id: "work", label: "Work", user: profile.github.work },
  { id: "personal", label: "Personal", user: profile.github.personal },
];

const PALETTE = {
  light: ["#e8ecf1", "#a7f3d0", "#34d399", "#059669", "#065f46"],
  dark: ["#1a222d", "#064e3b", "#047857", "#10b981", "#6ee7b7"],
};

export default function GitHubActivity({ theme }) {
  const [tab, setTab] = useState("work");
  const account = ACCOUNTS.find((a) => a.id === tab);

  return (
    <section id="activity" className="section">
      <div className="container">
        <SectionHeader eyebrow="Consistency" title="Days I code">
          Contributions over the last year across my work and personal GitHub accounts.
        </SectionHeader>

        <div className="card activity reveal">
          <div className="activity__head">
            <div className="tabs" role="tablist" aria-label="GitHub account">
              {ACCOUNTS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === a.id}
                  className={`tabs__btn ${tab === a.id ? "is-active" : ""}`}
                  onClick={() => setTab(a.id)}
                >
                  {a.label} <span className="tabs__count mono">@{a.user}</span>
                </button>
              ))}
            </div>
            <a href={`https://github.com/${account.user}`} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
              <FiGithub aria-hidden /> Open profile
            </a>
          </div>

          <div className="activity__calendar">
            <GitHubCalendar
              key={account.user}
              username={account.user}
              colorScheme={theme}
              theme={PALETTE}
              blockSize={12}
              blockMargin={4}
              fontSize={13}
              errorMessage="Couldn't load GitHub activity right now."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
