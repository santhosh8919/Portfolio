import {
  Braces,
  Database,
  Layers3,
  Network,
  Server,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/portfolio";

const icons: Record<(typeof skillGroups)[number]["icon"], ComponentType<{ size?: number }>> = {
  code: Braces,
  layers: Layers3,
  server: Server,
  database: Database,
  wrench: Wrench,
  network: Network,
};

export default function Skills() {
  return (
    <section className="section-shell section-tinted" id="skills">
      <div className="page-container">
        <SectionHeading
          eyebrow="Technical skills"
          title="Tools I use to build."
          description="A practical toolkit for developing, integrating, and supporting web applications."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.title} delay={index * 0.05}>
                <article className="skill-card">
                  <div className="skill-card-heading">
                    <span className="skill-icon"><Icon size={20} /></span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-chips">
                    {group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
