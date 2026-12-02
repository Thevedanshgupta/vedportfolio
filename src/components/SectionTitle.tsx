import type { ReactNode } from 'react';
type Props = { eyebrow: string; title: ReactNode; text?: string };
export default function SectionTitle({ eyebrow, title, text }: Props) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
