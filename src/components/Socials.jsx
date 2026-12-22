import { FaGithub, FaLinkedin, FaYoutube, FaInstagram, FaFacebook, FaXTwitter, FaSuitcase } from "react-icons/fa6";
import { profile } from "../data/profile.js";

const ITEMS = [
  { href: profile.socials.github, label: "GitHub", icon: FaGithub },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: profile.socials.youtube, label: "YouTube", icon: FaYoutube },
  { href: profile.socials.instagram, label: "Instagram", icon: FaInstagram },
  { href: profile.socials.facebook, label: "Facebook", icon: FaFacebook },
  { href: profile.socials.twitter, label: "X (Twitter)", icon: FaXTwitter },
  { href: profile.socials.naukri, label: "Naukri Creator Hub", icon: FaSuitcase },
];

export default function Socials({ className = "" }) {
  return (
    <ul className={`socials ${className}`}>
      {ITEMS.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="icon-btn">
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
