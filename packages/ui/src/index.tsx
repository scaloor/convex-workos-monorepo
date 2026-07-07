import type { ReactNode } from 'react';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function Card(props: { title: string; children: ReactNode }) {
  return (
    <section style={{ border: '1px solid #ddd', borderRadius: 12, padding: 20, marginBlock: 16 }}>
      <h2 style={{ marginTop: 0 }}>{props.title}</h2>
      {props.children}
    </section>
  );
}
