export default function SectionHeading({ eyebrow, title, intro, as: Tag = 'h2', id }) {
  return (
    <div className="section__head">
      {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
      <Tag id={id} className="section__title">{title}</Tag>
      {intro && <p className="section__lead">{intro}</p>}
    </div>
  );
}
