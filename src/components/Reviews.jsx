import Reveal from './Reveal';
import { IconCard, SectionHead } from './ui';
import { reviews, trustPoints } from '@/data/content';

/**
 * Shows genuine customer reviews from data/content.js when any exist.
 * With no reviews it shows factual trust information instead — never placeholder testimonials.
 * Review shape: { name, location?, device?, date, text } — publish only with the customer's consent.
 */
export default function Reviews() {
  if (reviews.length) {
    return (
      <section className="section" aria-labelledby="reviews-title">
        <div className="container">
          <SectionHead eyebrow="Reviews" title="What BexyTV viewers say" id="reviews-title" />
          <div className="grid grid--3">
            {reviews.map((r, i) => (
              <Reveal key={`${r.name}-${r.date}`} delay={(i % 3) * 0.06}>
                <figure className="card" style={{ margin: 0 }}>
                  <blockquote style={{ margin: 0 }}>
                    <p>“{r.text}”</p>
                  </blockquote>
                  <figcaption className="muted" style={{ marginTop: 16, fontSize: '0.9rem' }}>
                    <strong style={{ color: 'var(--text)' }}>{r.name}</strong>
                    {r.location ? ` · ${r.location}` : ''}
                    {r.device ? ` · ${r.device}` : ''}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" aria-labelledby="trust-title">
      <div className="container">
        <SectionHead eyebrow="No surprises" title="Everything about BexyTV is out in the open" id="trust-title">
          {'Prices, [device guides](/installation/) and [policies](/legal/terms/) are published in full, so you can check what matters to you before choosing a [BexyTV plan](/pricing/).'}
        </SectionHead>
        <div className="grid grid--3">
          {trustPoints.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.06}>
              <IconCard {...t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
