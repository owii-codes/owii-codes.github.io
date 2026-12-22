import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiMail, FiPhone, FiSend, FiCheckCircle, FiAlertCircle, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { profile } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";
import Socials from "./Socials.jsx";

// Pop-up confirmation after sending; hides itself after a few seconds.
function Toast({ status, onClose }) {
  useEffect(() => {
    if (status !== "sent" && status !== "error") return;
    const t = setTimeout(onClose, status === "sent" ? 5000 : 8000);
    return () => clearTimeout(t);
  }, [status, onClose]);

  if (status !== "sent" && status !== "error") return null;
  const ok = status === "sent";
  return (
    <div className={`toast ${ok ? "toast--ok" : "toast--err"}`} role={ok ? "status" : "alert"}>
      <span className="toast__icon">{ok ? <FiCheckCircle aria-hidden /> : <FiAlertCircle aria-hidden />}</span>
      <div className="toast__body">
        <strong>{ok ? "Message sent!" : "Message not sent"}</strong>
        <span>
          {ok ? "Thanks for reaching out - I'll get back to you soon." : <>Please try again, or email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
        </span>
      </div>
      <button type="button" className="toast__close" aria-label="Dismiss" onClick={onClose}><FiX /></button>
      <span className="toast__bar" aria-hidden />
    </div>
  );
}

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Extra details for the notification email (see email-template/).
    const f = form.current;
    f.sent_at.value = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";
    f.page_url.value = window.location.href;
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
        <SectionHeader title="Let's build something.">
          Opportunities, collaborations, or just a hello - I usually reply within a day.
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
            <input type="hidden" name="sent_at" />
            <input type="hidden" name="page_url" />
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
          </form>
          <Toast status={status} onClose={() => setStatus("idle")} />
        </div>
      </div>
    </section>
  );
}
