export default function SectionHeading({ eyebrow, titulo, texto }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{titulo}</h2>
      {texto && <p className="section-text">{texto}</p>}
    </div>
  );
}
