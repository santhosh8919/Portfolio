import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profileLinks } from "../data/portfolio";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid page-container">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="availability-dot" />
            Open to Software Developer Opportunities
          </motion.div>

          <motion.p
            className="hero-greeting"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            Santhosh <span>Mudavath</span>
          </motion.h1>
          <motion.p
            className="hero-role"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Software Developer <span className="role-divider">|</span> Full Stack Developer
          </motion.p>
          <motion.p
            className="hero-intro"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.27 }}
          >
            Hi, I&apos;m Santhosh Mudavath, a passionate Software Developer specializing in Java and
            MERN Stack development. I build scalable web applications, secure REST APIs, and
            real-time communication platforms. I enjoy solving complex problems and transforming
            ideas into practical software solutions.
          </motion.p>
          <motion.div
            className="hero-actions flex flex-wrap items-center gap-2"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
          >
            <a className="button button-primary" href="#projects">
              View Projects <ArrowRight size={17} />
            </a>
            <a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">
              <Download size={16} /> Download PDF Resume
            </a>
            <a className="button button-quiet" href="#contact">
              Contact Me <ArrowDown size={15} />
            </a>
          </motion.div>
          <p className="resume-alternative">
            Prefer Word? <a href="/resume.docx" download>Download the DOCX version</a>
          </p>

          <div className="hero-socials flex items-center gap-3" aria-label="Social profiles">
            <span className="social-caption">Find me on</span>
            <a href={profileLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={profileLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={profileLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
              <span className="leetcode-icon">LC</span>
            </a>
            <a href={`mailto:${profileLinks.email}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.18, ease: "easeOut" }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="portrait-shell">
            <img src="/profile.png" alt="Portrait of Santhosh Mudavath" fetchPriority="high" />
          </div>
          <div className="code-card">
            <div className="code-card-top">
              <span /><span /><span />
              <small>developer.ts</small>
            </div>
            <pre aria-label="Developer code illustration"><code><span className="code-purple">const</span> developer = {"{"}
{"\n"}  name: <span className="code-green">&quot;Santhosh&quot;</span>,
{"\n"}  stack: [<span className="code-green">&quot;Java&quot;</span>, <span className="code-green">&quot;MERN&quot;</span>],
{"\n"}  builds: <span className="code-blue">&quot;for people&quot;</span>
{"\n"}{"}"}</code></pre>
          </div>
          <div className="visual-label">
            <span className="visual-label-icon"><span className="availability-dot" /></span>
            <span><b>Based in India</b><small>Hyderabad, Telangana</small></span>
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        Scroll to explore <ArrowDown size={14} />
      </a>
    </section>
  );
}
