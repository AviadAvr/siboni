import { tinaField } from 'tinacms/dist/react';

// Section title block. `doc` + field names make the texts click-to-edit in TinaCMS.
export default function SectionHeading({ eyebrow, doc, titleField = 'title', introField = 'intro', as: Tag = 'h2', id }) {
  const title = doc?.[titleField];
  const intro = doc?.[introField];
  return (
    <div className="section__head">
      {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
      <Tag id={id} className="section__title" data-tina-field={tinaField(doc, titleField)}>{title}</Tag>
      {intro && <p className="section__lead" data-tina-field={tinaField(doc, introField)}>{intro}</p>}
    </div>
  );
}
