const Tags = ({ items, label }) => (
  <ul className="tags" aria-label={label}>
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export default Tags;
