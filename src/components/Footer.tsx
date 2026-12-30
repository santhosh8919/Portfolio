import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profileLinks } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home" aria-label="Back to top">
        <span className="brand-mark">SM</span>
      </a>
      <p>Designed & built by Santhosh Mudavath · © {new Date().getFullYear()}</p>
      <div className="footer-actions">
        <a href={profileLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={17} />
        </a>
        <a href={profileLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={17} />
        </a>
        <a href={`mailto:${profileLinks.email}`} aria-label="Email">
          <Mail size={17} />
        </a>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}
