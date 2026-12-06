import { weekdayOf } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { weeklyRows } from '../lib/hours';
import type { OpeningInfo } from '../lib/useOpening';
import type { Resource } from '../lib/resource';
import { telHref } from '../lib/contact';
import { engine } from '../lib/engine';
import { Notice } from './Notice';
import { Struck } from './Struck';

import { Photo } from './Photo';
import { Emphasis } from './Emphasis';

/** The Live Demo and preview mode show a fictional studio: say so next to its details. */
const SAMPLE_BUSINESS = __BOOKING_DEMO__ || engine.mode === 'preview';

interface VisitProps {
  values: SiteValues;
  ownerFields: string[];
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/**
 * Visit, on buff: the mark and heading, then the ASSAY PLATE — the studio hours engraved on a slate plate,
 * today's line marked in the metal (a semantic description list, today announced) — beside the ADDRESS
 * CARD on bench paper: the studio's photograph across its top, then the name, address, phone, email,
 * directions and how to find the stairs.
 */
export function Visit({ values, ownerFields, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  const note = values['visit.note'];
  return (
    <section id="visit" className="visit section" aria-labelledby="visit-title">
      <div className="shell">
        <header className="visit__head">
          <Struck text={values['visit.mark']} />
          <h2 id="visit-title" className="section-title" data-reveal="">
            <Emphasis text={values['visit.title']} />
          </h2>
          {SAMPLE_BUSINESS && (
            <p className="sample-note">
              <span className="tag">Sample</span>
              {__BOOKING_DEMO__ ? 'This demo shows a fictional studio' : 'Preview shows a fictional studio'} — its address, phone and email are
              examples.
            </p>
          )}
        </header>
        <div className="visit__layout">
          <div className="plate">
            <Hours business={business} opening={opening} onRetry={onRetry} />
          </div>
          <div className={`address-card${photo ? '' : ' address-card--text'}`}>
            {photo && (
              <figure className="address-card__photo" data-reveal="">
                <Photo image={photo} sizes="(min-width: 960px) 34vw, 92vw" />
                {!ownerFields.includes('visit.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
              </figure>
            )}
            <div className="address-card__body">
              <Address business={business} />
              {note && (
                <div className="address-card__note">
                  <h3>Finding it</h3>
                  <p className="prewrap">{note}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The plate: the week's hours, today marked, and changes in the next two weeks. */
function Hours({ business, opening, onRetry }: Omit<VisitProps, 'values' | 'ownerFields'>) {
  if (business.status === 'loading') {
    return (
      <div aria-busy="true">
        <h3 className="plate__title">Studio hours</h3>
        <span className="skeleton skeleton--row" />
        <span className="skeleton skeleton--row" />
      </div>
    );
  }
  if (business.status === 'error') {
    if (business.error.code === 'NOT_CONFIGURED') {
      return (
        <>
          <h3 className="plate__title">Studio hours</h3>
          <p className="quiet-state">Studio hours and contact details will be listed here soon.</p>
        </>
      );
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>We couldn't load the hours just now.</p>
      </Notice>
    );
  }
  const b = business.data;
  const rows = weeklyRows(b.openingHours, b.locale);
  const todayWeekday = opening.today ? weekdayOf(opening.today) : null;
  return (
    <>
      <h3 className="plate__title">Studio hours</h3>
      {opening.status && (
        <p className="open-status" data-open={opening.status.open}>
          <span className="open-status__dot" aria-hidden="true" />
          {opening.status.text}
        </p>
      )}
      <dl className="hours">
        {rows.map((row) => {
          const isToday = todayWeekday !== null && row.weekdays.includes(todayWeekday);
          return (
            <div className={`hours__row ${isToday ? 'hours__row--today' : ''}`} key={row.label}>
              <dt>
                {row.label}
                {isToday && <span className="sr-only"> (today)</span>}
              </dt>
              <dd>{row.hours}</dd>
            </div>
          );
        })}
      </dl>
      {opening.changes.length > 0 && (
        <div className="hours-changes">
          <h4>Changes in the next two weeks</h4>
          <ul role="list">
            {opening.changes.map((change) => (
              <li key={change.date}>
                <span>{change.label}</span> <span>{change.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/** The card's words: the studio's name, address, phone, email and directions. */
function Address({ business }: { business: Resource<Business> }) {
  if (business.status === 'loading') {
    return (
      <div aria-busy="true">
        <h3>Address</h3>
        <span className="skeleton skeleton--row" />
      </div>
    );
  }
  if (business.status !== 'ready') return null;
  const b = business.data;
  const { address, phone, email } = b.contact;
  return (
    <div>
      <h3>Address</h3>
      <address className="contact">
        <span className="contact__name">{b.name}</span>
        {address && <span className="prewrap">{address}</span>}
        {phone && (
          <a href={telHref(phone)}>
            <span className="sr-only">Phone: </span>
            {phone}
          </a>
        )}
        {email && (
          <a href={`mailto:${email}`}>
            <span className="sr-only">Email: </span>
            {email}
          </a>
        )}
      </address>
      {address && (
        <a
          className="link-button contact__directions"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions<span className="sr-only"> (opens a map in a new tab)</span>
        </a>
      )}
    </div>
  );
}
