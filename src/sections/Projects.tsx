import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/portfolio";

const filters = ["All", "React.js", "Node.js", "MongoDB", "Socket.IO"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visibleProjects = useMemo(
    () => filter === "All" ? projects : projects.filter((project) => project.technologies.includes(filter)),
    [filter],
  );

  return (
    <section className="section-shell section-tinted" id="projects">
      <div className="page-container">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects built around real needs."
            description="A selection of applications covering mental wellness, communication, food sharing, and book exchange."
          />
          <a className="inline-link github-all-link" href="https://github.com/santhosh8919/" target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="project-filters" aria-label="Filter projects by technology">
          {filters.map((item) => (
            <button
              className={filter === item ? "filter-button filter-active" : "filter-button"}
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item === "All" ? "All projects" : item.replace(".js", "")}
            </button>
          ))}
        </div>

        <div className="projects-grid" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.06}>
              <article className="project-card">
                <a
                  className="project-image-link"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name} live demo`}
                >
                  <img
                    className="project-image"
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-image-cta">View live <ExternalLink size={14} /></span>
                </a>
                <div className="project-body">
                  <div className="project-title-row">
                    <div>
                      <p className="project-subtitle">{project.subtitle}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <span className="project-index">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <div className="project-tech-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Github size={16} /> Source code
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Live demo <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
