import { EXPERIENCES } from "../constants";
import Section from "./Section";
import Tags from "./Tags";

// Turns **text** into <strong>text</strong>.
const emphasise = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="timeline">
      {EXPERIENCES.map((job, i) => (
        <li key={job.company + job.period} className={`job ${i === 0 ? "job--current" : ""}`}>
          <header className="job__head">
            <h3>
              {job.role} <span className="job__at">at {job.company}</span>
            </h3>
            <p className="job__period">{job.period}</p>
          </header>
          <ul className="job__list">
            {job.highlights.map((h, k) => (
              <li key={k}>{emphasise(h)}</li>
            ))}
          </ul>
          <Tags items={job.technologies} label={`Technologies used at ${job.company}`} />
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
