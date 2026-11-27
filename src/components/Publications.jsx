import { PUBLICATIONS } from "../constants";
import Section from "./Section";

const Publications = () => (
  <Section id="publications" title="Publications">
    <ul className="publications">
      {PUBLICATIONS.map((pub) => (
        <li key={pub.title} className="publication">
          <p className="publication__citation">
            <a
              className="publication__link"
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
            >
              “{pub.title}”
            </a>
            , {pub.venue}, <span className="publication__date">{pub.date}</span>
          </p>
        </li>
      ))}
    </ul>
  </Section>
);

export default Publications;