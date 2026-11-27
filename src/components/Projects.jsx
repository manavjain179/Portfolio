import { PROJECTS } from "../constants";
import Section from "./Section";
import Tags from "./Tags";

const Projects = () => (
  <Section id="projects" title="Projects">
    <ul className="projects">
      {PROJECTS.map((p) => (
        <li key={p.title} className="project">
          <div className="project__main">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.highlights && (
              <ul className="project__list">
                {p.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}
            {p.link && (
              <a className="project__link" href={p.link} target="_blank" rel="noopener noreferrer">
                View code
              </a>
            )}
          </div>
          <Tags items={p.technologies} label={`Technologies used in ${p.title}`} />
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;