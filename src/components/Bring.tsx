import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_LABEL, durationSpoken, kindOf, minutesLabel, priceTerms, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Struck } from './Struck';

interface BringProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** The chosen answer as a booking-note line, so the jeweller knows what is coming to the bench. */
const bringNote = (answer: string) => `Bringing in: ${answer.trim()}`;

/**
 * "What are you bringing in?" — on buff, the owner's answers as a tab list (arrow keys, Home, End), and
 * beside them the answer's JOB TICKET, written the way a jeweller logs every piece that comes in: ruled
 * fields for the appointment that fits (`serviceFor`: the owner names it), its LIVE length and fee from
 * the engine, what to bring and what happens next, with Book at its foot — which writes "Bringing in: …"
 * into the booking note. An answer whose appointment isn't offered (renamed or removed in the dashboard)
 * keeps its words but loses its Book; with no answers the section is hidden. Nothing here prices a piece.
 */
export function Bring({ values, ownerFields, services, business, onBook }: BringProps) {
  const items = values['bring.items'];
  const list = services.status === 'ready' ? services.data : [];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const photo = values['bring.photo'];
  if (items.length === 0) return null;
  const index = Math.min(active, items.length - 1);
  const item = items[index];
  const service = serviceFor(list, item.appointment);
  const locale = business?.locale ?? 'en-AU';
  const price = service ? priceTerms(service, locale) : null;

  /** Arrow keys move from the tab that has focus (normally the selected one), wrapping at either end. */
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, from: number) => {
    const last = items.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: from === last ? 0 : from + 1,
      ArrowRight: from === last ? 0 : from + 1,
      ArrowUp: from === 0 ? last : from - 1,
      ArrowLeft: from === 0 ? last : from - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = moves[e.key];
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className={`bring section${photo ? ' bring--photo' : ''}`} id="bring" aria-labelledby="bring-title">
      <div className="shell">
        <header className="bring__head">
          <div className="bring__words">
            <Struck text={values['bring.mark']} />
            <h2 id="bring-title" className="section-title" data-reveal="">
              <Emphasis text={values['bring.title']} />
            </h2>
            {values['bring.intro'] && <p className="section-intro">{values['bring.intro']}</p>}
          </div>
          {photo && (
            <figure className="bring__photo" data-reveal="">
              <Photo image={photo} sizes="(min-width: 1200px) 16rem, (min-width: 960px) 22vw, 1px" />
              {!ownerFields.includes('bring.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
            </figure>
          )}
        </header>

        <div className="bring__grid">
          <div className="answers" role="tablist" aria-orientation="vertical" aria-label="What you’re bringing">
            {items.map((a, i) => (
              <button
                key={`${i}-${a.answer}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === index}
                aria-controls={`${id}-panel`}
                tabIndex={i === index ? 0 : -1}
                className="answer"
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="answer__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="answer__text">{a.answer}</span>
              </button>
            ))}
          </div>

          <div className="ticket" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} tabIndex={0}>
            <div className="ticket__inner" key={index}>
              <p className="ticket__top">
                <span>Job ticket</span>
                <span className="ticket__no" aria-hidden="true">
                  No. {String(index + 1).padStart(3, '0')}
                </span>
              </p>
              <p className="ticket__answer">{item.answer}</p>
              <dl className="ticket__fields">
                <div className="ticket__row ticket__row--appt">
                  <dt>Appointment</dt>
                  <dd>
                    <span className="ticket__appt">{service ? service.name : item.appointment}</span>
                    {service && <span className="ticket__kind">{KIND_LABEL[kindOf(service)]}</span>}
                  </dd>
                </div>
                {service && price && (
                  <div className="ticket__pair">
                    <div className="ticket__row">
                      <dt>At the bench</dt>
                      <dd className="ticket__figure">
                        <span aria-hidden="true">{minutesLabel(service.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
                      </dd>
                    </div>
                    <div className="ticket__row">
                      <dt>{price.label}</dt>
                      <dd className="ticket__figure">
                        {price.kind === 'from' && <span className="ticket__from">from </span>}
                        {price.amount}
                      </dd>
                    </div>
                  </div>
                )}
                {item.bring && (
                  <div className="ticket__row">
                    <dt>Bring</dt>
                    <dd>{item.bring}</dd>
                  </div>
                )}
                {item.happens && (
                  <div className="ticket__row">
                    <dt>What happens</dt>
                    <dd>{item.happens}</dd>
                  </div>
                )}
              </dl>
              {service && (
                <div className="ticket__foot">
                  {price?.note && <p className="ticket__note">{price.note}</p>}
                  <a className="btn btn--primary" href="#book" onClick={bookLink(onBook, service.id, bringNote(item.answer))}>
                    Book this<span className="sr-only">: {service.name}</span>
                    <span className="btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
