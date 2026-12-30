import { Award, GraduationCap, Trophy } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { certifications, education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="section-shell" id="education">
      <div className="page-container">
        <SectionHeading
          eyebrow="Education & recognition"
          title="Grounded in learning."
          description="Academic foundations, professional learning, and community involvement."
        />

        <div className="education-layout">
          <div className="education-column">
            <h3 className="subsection-title"><GraduationCap size={19} /> Education</h3>
            <div className="education-list">
              {education.map((item, index) => (
                <Reveal key={item.degree} delay={index * 0.05}>
                  <article className="education-card">
                    <span className="education-dot" />
                    <p className="education-date">{item.date}</p>
                    <h4>{item.degree}</h4>
                    <p>{item.school}</p>
                    <span className="education-result">{item.result}</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="recognition-column">
            <h3 className="subsection-title"><Award size={19} /> Certifications</h3>
            <div className="certification-list">
              {certifications.map((certification) => (
                <a
                  className="certification-card"
                  href={certification.url}
                  key={certification.title}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="certification-icon"><Award size={18} /></span>
                  <span><b>{certification.title}</b><small>{certification.issuer}</small></span>
                  <span className="certification-arrow">↗</span>
                </a>
              ))}
            </div>

            <h3 className="subsection-title activities-title"><Trophy size={19} /> Achievements & activities</h3>
            <ul className="activity-list">
              <li><span>600+ coding problems solved on LeetCode and GeeksforGeeks.</span></li>
              <li><span>Codefest Nationwide Coding Hackathon, NIT Durgapur (2025).</span></li>
              <li><span>Class Representative for 2 years; NSS Volunteer.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
