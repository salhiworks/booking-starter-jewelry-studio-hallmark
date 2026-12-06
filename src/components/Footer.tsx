import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';
import { Struck } from './Struck';

const YEAR = new Date().getFullYear();
/** The section marks that run along the footer's hallmark row, after the maker's mark. */
const MARKS = ['bring.mark', 'fees.mark', 'made.mark', 'bench.mark', 'faq.mark', 'book.mark', 'visit.mark'] as const;

/**
 * On slate. First the HALLMARK ROW, ruled out to both edges like the marks along a ring's shank: the
 * maker's mark (the owner's initials, struck solid in the metal) and the page's section marks in gold
 * outline. Then the studio's name at reading size with the tagline and the main action, the sections,
 * the contact, and the © line.
 */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const contact = business?.contact;
  const marks = MARKS.map((k) => values[k].trim()).filter(Boolean);
  const initials = values['brand.initials'].trim();
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      {(initials || marks.length > 0) && (
        <div className="site-footer__marks" aria-hidden="true" data-reveal="">
          <ol className="hallmarks" role="list">
            {initials && (
              <li>
                <Struck text={initials} filled className="struck--maker" />
              </li>
            )}
            {marks.map((m, i) => (
              <li key={`${i}-${m}`}>
                <Struck text={m} />
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{name}</p>
          {values['footer.tagline'] && <p className="site-footer__tagline">{values['footer.tagline']}</p>}
          <a className="btn btn--primary" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
        <nav className="site-footer__col" aria-label="Footer">
          <p className="site-footer__label">On this page</p>
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {contact && (contact.address || contact.phone || contact.email) && (
          <div className="site-footer__col">
            <p className="site-footer__label">Contact</p>
            <address className="site-footer__contact">
              {contact.address && <span className="prewrap">{contact.address}</span>}
              {contact.phone && <a href={telHref(contact.phone)}>{contact.phone}</a>}
              {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
            </address>
          </div>
        )}
      </div>
      <div className="site-footer__meta">
        <p>
          © {YEAR} {name}
        </p>
        <a className="site-footer__staff" href="/admin/">
          Owner login
        </a>
      </div>
    </footer>
  );
}
