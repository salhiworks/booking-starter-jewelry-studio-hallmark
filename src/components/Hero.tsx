import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { cheapest, durationSpoken, indexOrder, kindOf, minutesLabel, priceLabel } from '../lib/services';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** imagesizes must match the preload in index.html. */
export const HERO_SIZES = '(min-width: 1664px) 1600px, 100vw';

interface HeroProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * The first screen, on pumice, set like an engraved plate: what and where on one ruled line, then the
 * headline cut large across the full width (the last words in bronze). Beneath it the STAMP LINE — the
 * live facts, each struck into its own cartouche like the marks along a ring's shank: the free
 * consultation with its length, the lowest priced appointment with its name (each opens that appointment),
 * today's open status. Then the sentence and the actions, and under everything the bench photograph as a
 * wide 21:9 strip. Phones: headline, actions, stamps, sentence, then the strip — the actions and the
 * status always on the first screen.
 */
export function Hero({ values, ownerFields, services, business, opening, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  const own = ownerFields.includes('hero.photo');
  const kicker = values['hero.kicker'].trim();
  const place = values['hero.place'].trim();
  const secondary = values['hero.secondary'].trim();
  return (
    <section className={`hero${photo ? '' : ' hero--no-photo'}`} id="top" aria-labelledby="hero-title">
      <div className="hero__plate">
        {(kicker || place) && (
          <p className="hero__kicker">
            {kicker && <span>{kicker}</span>}
            {place && <span className="hero__place">{place}</span>}
          </p>
        )}
        <h1 id="hero-title" className="hero__title">
          <Emphasis text={values['hero.title']} />
        </h1>
        <div className="hero__stamps">
          <Facts services={services} business={business} opening={opening} onBook={onBook} />
        </div>
        <div className="hero__row">
          {values['hero.lede'] && <p className="hero__lede">{values['hero.lede']}</p>}
          <div className="hero__actions">
            <a className="btn btn--primary btn--large" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
            {secondary && (
              <a className="text-link" href="#bring">
                {secondary}
              </a>
            )}
          </div>
        </div>
      </div>
      {photo && (
        <figure className="hero__strip">
          <Photo image={photo} sizes={HERO_SIZES} priority className="frame--strip" />
          {!own && <figcaption className="photo-label">Sample photo</figcaption>}
        </figure>
      )}
    </section>
  );
}

/**
 * The stamp line: each fact struck into a cut-corner cartouche — the free consultation (if one is
 * offered) and the lowest priced appointment, each a link that opens that appointment, then today's open
 * status.
 */
function Facts({ services, business, opening, onBook }: { services: Resource<Service[]>; business: Business | null; opening: OpeningInfo; onBook: StartBooking }) {
  if (services.status === 'loading') return <div className="facts facts--loading" aria-hidden="true" />;
  const locale = business?.locale ?? 'en-AU';
  const list = services.status === 'ready' ? indexOrder(services.data) : [];
  const consult = list.find((s) => kindOf(s) === 'consult' && s.priceCents === 0) ?? null;
  const priced = cheapest(list);
  return (
    <ul className="facts" role="list">
      {consult && (
        <li>
          <a className="fact" href="#book" onClick={bookLink(onBook, consult.id)}>
            <span className="fact__value">Free</span>
            <span className="fact__term">
              <span aria-hidden="true">{minutesLabel(consult.durationMinutes)} consultation</span>
              <span className="sr-only">
                {durationSpoken(consult.durationMinutes)} — book {consult.name}
              </span>
            </span>
          </a>
        </li>
      )}
      {priced && (
        <li>
          <a className="fact" href="#book" onClick={bookLink(onBook, priced.id)}>
            <span className="fact__value">{priceLabel(priced, locale)}</span>
            <span className="fact__term">
              {priced.name}
              <span className="sr-only"> — book it</span>
            </span>
          </a>
        </li>
      )}
      {opening.status && (
        <li className="fact fact--status" data-open={opening.status.open}>
          <span className="fact__dot" aria-hidden="true" />
          <span className="fact__term">{opening.status.text}</span>
        </li>
      )}
    </ul>
  );
}
