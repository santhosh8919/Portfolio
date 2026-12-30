import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profileLinks } from "../data/portfolio";

type FormStatus = { kind: "success" | "error"; message: string } | null;

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const subject = String(values.get("subject") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();

    if (!name || !email || !subject || !message) {
      setStatus({ kind: "error", message: "Please complete every field before continuing." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ kind: "error", message: "Enter a valid email address." });
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${profileLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({
      kind: "success",
      message: "Your email app should open with this draft. Review and send it to complete delivery.",
    });
  };

  return (
    <section className="section-shell contact-section" id="contact">
      <div className="page-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s Build Something Great Together"
          description="Have an opportunity, a project idea, or just want to connect? Send me a note."
          align="center"
        />

        <div className="contact-layout">
          <Reveal className="contact-details">
            <p className="contact-lead">
              I&apos;m open to Software Developer opportunities and conversations about building useful products.
            </p>
            <a className="contact-detail" href={`mailto:${profileLinks.email}`}>
              <span><Mail size={18} /></span>
              <span><small>Email</small><b>{profileLinks.email}</b></span>
              <ArrowUpRight size={16} />
            </a>
            <a className="contact-detail" href={`tel:${profileLinks.phone.replace(/\s/g, "")}`}>
              <span><Phone size={18} /></span>
              <span><small>Phone</small><b>{profileLinks.phone}</b></span>
              <ArrowUpRight size={16} />
            </a>
            <div className="contact-detail">
              <span><MapPin size={18} /></span>
              <span><small>Location</small><b>Hyderabad, Telangana, India</b></span>
            </div>
            <div className="contact-socials">
              <a href={profileLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={profileLinks.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            </div>
          </Reveal>

          <Reveal className="contact-form-card" delay={0.08}>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input autoComplete="name" name="name" placeholder="Jane Smith" required />
                </label>
                <label>
                  <span>Email address</span>
                  <input autoComplete="email" name="email" type="email" placeholder="jane@example.com" required />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input name="subject" placeholder="What would you like to discuss?" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows={5} placeholder="Write your message..." required />
              </label>
              <button className="button button-primary form-submit" type="submit">
                Open email draft <ArrowUpRight size={17} />
              </button>
              {status && (
                <p className={`form-status form-status-${status.kind}`} role="status" aria-live="polite">
                  {status.message}
                </p>
              )}
              <p className="form-note">This opens your email app; the message is not sent automatically.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
