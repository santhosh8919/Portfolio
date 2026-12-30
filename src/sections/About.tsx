import { ArrowUpRight, Code2, Database, Lightbulb, UsersRound } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profileLinks } from "../data/portfolio";

const highlights = [
  { icon: Code2, title: "Full-stack development", detail: "From frontend interfaces to API and database design" },
  { icon: Database, title: "Java & MERN stack", detail: "Building practical, end-to-end web applications" },
  { icon: Lightbulb, title: "REST API development", detail: "Secure endpoints, authentication, and validation" },
  { icon: UsersRound, title: "Problem-solving", detail: "600+ coding problems solved; collaborative teammate" },
];

export default function About() {
  return (
    <section className="section-shell" id="about">
      <div className="page-container">
        <SectionHeading
          eyebrow="A little about me"
          title="Thoughtful engineering, practical solutions."
          description="I enjoy taking ideas from a rough problem statement to a useful, well-built application."
        />

        <div className="about-layout">
          <Reveal className="about-story">
            <p>
              I am a Computer Science graduate from IIIT Basar with practical experience in
              full-stack development, Java programming, REST API development, and real-time
              applications.
            </p>
            <p>
              My projects include authentication, database management, real-time messaging, and
              AI-powered applications. I enjoy learning new technologies, solving programming
              problems, and developing software that addresses real-world challenges.
            </p>
            <a
              className="inline-link"
              href={`https://leetcode.com/u/Mudavath_Santhosh/`}
              target="_blank"
              rel="noreferrer"
            >
              See my problem-solving profile <ArrowUpRight size={16} />
            </a>
          </Reveal>

          <div className="about-highlights">
            {highlights.map(({ icon: Icon, title, detail }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="highlight-card">
                  <span className="highlight-icon"><Icon size={19} /></span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="about-stat-row">
          <div><strong>600+</strong><span>Problems solved</span></div>
          <div><strong>Java</strong><span>Core programming</span></div>
          <div><strong>MERN</strong><span>Full-stack development</span></div>
          <div><strong>REST</strong><span>API development</span></div>
          <p className="sr-only">Contact email: {profileLinks.email}</p>
        </Reveal>
      </div>
    </section>
  );
}
