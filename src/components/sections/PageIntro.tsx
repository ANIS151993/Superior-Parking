import type { ReactNode } from 'react';

interface Props { title: string; description: string; children?: ReactNode }

export default function PageIntro({ title, description, children }: Props) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}
