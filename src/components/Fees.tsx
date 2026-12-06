import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_LABEL, durationSpoken, kindOf, kinds, minutesLabel, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';
import { Struck } from './Struck';

interface FeesProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Appointments & fees as a FEE CARD on bench paper: two columns — Commission and Repair & care
 * (`kinds()`: read from each engine service's name) — each appointment a ruled line: its name in
 * Marcellus and its fee right-aligned in tabular figures, its live length and kind, the description's
 * first part and its "Good for" line, and Book (the whole line is the link). Under the card: how a
 * piece is priced in three steps and the small print; beside it, ring sizes with a photograph and a ring-size stick (the owner's size marks).
 * Every figure is live from the engine; no piece is ever priced here.
 */
export function Fees({ values, ownerFields, services, business, onRetry, onBook }: FeesProps) {
  const locale = business?.locale ?? 'en-AU';
  const steps = values['fees.steps'];
  const sizesPhoto = values['sizes.photo'];
  const sizesTitle = values['sizes.title'].trim();
  const stick = values['sizes.stick'].trim().split(/\s+/).filter(Boolean).slice(0, 30);
  return (
    <section className="fees section" id="fees" aria-labelledby="fees-title">
      <div className="shell">
        <header className="fees__head">
          <div>
            <Struck text={values['fees.mark']} />
            <h2 id="fees-title" className="section-title" data-reveal="">
              <Emphasis text={values['fees.title']} />
            </h2>
          </div>
          {values['fees.intro'] && <p className="section-intro">{values['fees.intro']}</p>}
        </header>

        {services.status === 'loading' && (
          <div className="feecard feecard--loading" aria-busy="true">
            <p className="sr-only" role="status">
              Loading appointments…
            </p>
            <span className="skeleton skeleton--block" aria-hidden="true" />
            <span className="skeleton skeleton--block" aria-hidden="true" />
          </div>
        )}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn’t load the appointments just now.</p>
          </Notice>
        )}
        {services.status === 'ready' && services.data.length > 0 && (
          <div className="feecard" data-columns={Math.min(kinds(services.data).length, 2)}>
            {kinds(services.data).map((group) => (
              <div className="feecol" key={group.id}>
                <h3 className="feecol__title">{group.label}</h3>
                <ul className="feelist" role="list">
                  {group.services.map((s) => {
                    const price = priceTerms(s, locale);
                    const { lead, goodFor } = splitDescription(s.description);
                    return (
                      <li className="fee" key={s.id}>
                        <a className="fee__link" href="#book" onClick={bookLink(onBook, s.id)}>
                          <span className="fee__line">
                            <span className="fee__name">{s.name}</span>
                            <span className="fee__price">
                              {price.kind === 'from' && <span className="fee__from">from </span>}
                              {price.amount}
                            </span>
                          </span>
                          <span className="fee__meta">
                            <span aria-hidden="true">{minutesLabel(s.durationMinutes)}</span>
                            <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                            <span className="fee__kind">{KIND_LABEL[kindOf(s)]}</span>
                          </span>
                          {lead && <span className="fee__text">{lead}</span>}
                          {goodFor && (
                            <span className="fee__for">
                              <span className="fee__for-label">Good for</span> {goodFor}
                            </span>
                          )}
                          <span className="fee__book">
                            Book<span className="sr-only"> {s.name}</span> <span aria-hidden="true">→</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className={`fees__after${sizesTitle || values['sizes.text'] ? '' : ' fees__after--single'}`}>
          <div className="priced">
            {values['fees.stepsTitle'] && <h3 className="priced__title">{values['fees.stepsTitle']}</h3>}
            {steps.length > 0 && (
              <ol className="priced__steps" role="list">
                {steps.map((step, i) => (
                  <li key={`${i}-${step.title}`} data-reveal="">
                    <span className="priced__n" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="priced__name">{step.title}</span>
                    {step.text && <span className="priced__text">{step.text}</span>}
                  </li>
                ))}
              </ol>
            )}
            {values['fees.footnote'] && <p className="fees__small">{values['fees.footnote']}</p>}
          </div>
          {(sizesTitle || values['sizes.text']) && (
            <aside className={`sizes${sizesPhoto ? '' : ' sizes--text'}`} aria-labelledby={sizesTitle ? 'sizes-title' : undefined}>
              {sizesPhoto && (
                <figure className="sizes__photo" data-reveal="">
                  <Photo image={sizesPhoto} sizes="(min-width: 1200px) 30rem, (min-width: 960px) 40vw, 92vw" />
                  {!ownerFields.includes('sizes.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
                </figure>
              )}
              <div className="sizes__words">
                {sizesTitle && (
                  <h3 id="sizes-title" className="sizes__title">
                    <Emphasis text={values['sizes.title']} />
                  </h3>
                )}
                {values['sizes.text'] && <p className="sizes__text">{values['sizes.text']}</p>}
                {/* A ring-size stick: decorative, the text above says it. */}
                {stick.length > 0 && (
                  <ol className="sizes__stick" aria-hidden="true">
                    {stick.map((l, i) => (
                      <li key={`${i}-${l}`}>{l}</li>
                    ))}
                  </ol>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
