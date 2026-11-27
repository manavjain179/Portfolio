// Two-column section: sticky title on the left, content on the right.
const Section = ({ id, title, children }) => (
  <section id={id} className="section">
    <div className="wrap section__grid">
      <h2 className="section__title">{title}</h2>
      <div className="section__body">{children}</div>
    </div>
  </section>
);

export default Section;
