import { ABOUT_PARAGRAPHS, SKILLS } from "../constants";
import Section from "./Section";
import Tags from "./Tags";

const About = () => (
  <Section id="about" title="About">
    <div className="prose">
      {ABOUT_PARAGRAPHS.map((p, i) => (
        <p key={i} className={i === 0 ? "prose__lead" : undefined}>{p}</p>
      ))}
    </div>
    <div className="skills">
      {SKILLS.map(({ group, items }) => (
        <div key={group} className="skills__group">
          <h3>{group}</h3>
          <Tags items={items} label={group} />
        </div>
      ))}
    </div>
  </Section>
);

export default About;
