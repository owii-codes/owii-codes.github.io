import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiMail, FiPhone, FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { profile } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";
import Socials from "./Socials.jsx";

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(profile.emailjs.serviceId, profile.emailjs.templateId, form.current, {
        publicKey: profile.emailjs.publicKey,
      });
      form.current.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader eyebrow="Contact" title="Let's build something.">
          Hiring, freelance work through Orhan Infotech Studio, or just a hello — I usually reply within a day.
        </SectionHeader>

        <div className="contact__grid">
          <div className="contact__info reveal">
            <a className="card contact__row" href={`mailto:${profile.email}`}>
              <span className="contact__icon"><FiMail /></span>
              <span><small>Email</small>{profile.email}</span>
            </a>
            <a className="card contact__row" href={profile.whatsapp} target="_blank" rel="noreferrer">
              <span className="contact__icon contact__icon--wa"><FaWhatsapp /></span>
              <span><small>WhatsApp · fastest reply</small>Chat on WhatsApp</span>
            </a>
            <a className="card contact__row" href={profile.phoneHref}>
              <span className="contact__icon"><FiPhone /></span>
              <span><small>Phone</small>{profile.phone}</span>
            </a>
            <Socials className="contact__socials" />
          </div>

          <form ref={form} onSubmit={onSubmit} className="card contact__form reveal">
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="user_name" autoComplete="name" required maxLength={80} />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="user_email" type="email" autoComplete="email" required maxLength={120} />
            </div>
            <div className="field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="message" rows={5} required minLength={10} maxLength={2000} />
            </div>

            <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : <>Send message <FiSend aria-hidden /></>}
            </button>

            <p className="form-status" role="status" aria-live="polite">
              {status === "sent" && (
                <span className="form-status--ok"><FiCheckCircle aria-hidden /> Thanks! Your message is on its way — I'll reply soon.</span>
              )}
              {status === "error" && (
                <span className="form-status--err">
                  <FiAlertCircle aria-hidden /> Something went wrong. Please email me directly at{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
