export default function Card({ title, meta, children }) {
  return (
    <article className="card">
      {title && <h3 className="card-title">{title}</h3>}
      {meta && <p className="card-meta">{meta}</p>}
      {children}
    </article>
  );
}
