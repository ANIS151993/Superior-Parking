import { Plus } from 'lucide-react';
import { faq } from '../../data/faq';

export default function FAQ() {
  return (
    <section className="section faq" aria-labelledby="faq-heading">
      <div className="wrap faq-grid">
        <div><p className="eyebrow"><span></span>Before your visit</p><h2 id="faq-heading">Parking questions</h2></div>
        <div>
          {faq.map(({ question, answer }) => <details key={question}>
            <summary>{question} <Plus size={20} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}
