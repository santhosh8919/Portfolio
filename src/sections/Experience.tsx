import { BriefcaseBusiness, MapPin } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <section className="section-shell" id="experience">
      <div className="page-container">
        <SectionHeading
          eyebrow="Work experience"
          title="Learning by building with teams."
          description="Internship experience across full-stack web development and applied AI."
        />
        <div className="timeline">
          {experiences.map((experience, index) => (
            <Reveal key={experience.organization} delay={index * 0.08}>
              <article className="experience-item">
                <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
                <div className="experience-card">
                  <div className="experience-topline">
                    <span className="experience-date">{experience.date}</span>
                    <span className="experience-location"><MapPin size={14} /> {experience.location}</span>
                  </div>
                  <h3>{experience.role}</h3>
                  <h4>{experience.organization}</h4>
                  <ul>
                    {experience.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
