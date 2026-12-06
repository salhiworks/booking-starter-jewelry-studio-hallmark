import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../../App';
import type { SiteValues } from '../../lib/content';
import { engine } from '../../lib/engine';
import type { Resource } from '../../lib/resource';
import { Emphasis } from '../Emphasis';
import { bookLink } from '../../lib/bookLink';
import { Notice } from '../Notice';
import { ContactInstead } from './ContactInstead';
import { Struck } from '../Struck';

interface BookingSectionProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Online booking is open: configured, loaded, switched on and with something to book. */
function bookingReady(business: Resource<Business>, services: Resource<Service[]>) {
  return (
    engine.mode !== 'unconfigured' &&
    business.status === 'ready' &&
    services.status === 'ready' &&
    business.data.policies.onlineBookingEnabled &&
    services.data.length > 0
  );
}

/**
 * #book on the page, set as a BOOKING SLIP on bench paper: the slip's label, the heading and
 * one line, then the three steps — each number struck into a small stamp — and, past a perforated edge,
 * the tear-off stub: the section's mark struck solid in the metal and the button that opens the booking
 * sheet. While online booking is not
 * possible the slip says why, with the studio's contact details, and has no stub; every Book button
 * lands here in that case.
 */
export function BookingSection({ values, business, services, onRetry, onBook }: BookingSectionProps) {
  const ready = bookingReady(business, services);
  const label = values['book.slip'].trim();
  return (
    <section id="book" className="book section" aria-labelledby="book-title">
      <div className="shell">
        <div className={`slip${ready ? '' : ' slip--no-stub'}`}>
          <div className="slip__main">
            {label && (
              <p className="slip__label" aria-hidden="true">
                <span>{label}</span>
              </p>
            )}
            <header className="book__head">
              {!ready && <Struck text={values['book.mark']} />}
              <h2 id="book-title" className="section-title book__title" data-reveal="">
                <Emphasis text={values['book.title']} />
              </h2>
              {values['book.intro'] && <p className="book__intro">{values['book.intro']}</p>}
            </header>
            <div className="book__body">
              {ready && business.status === 'ready' ? (
                <Steps autoConfirm={business.data.policies.autoConfirm} />
              ) : (
                <BookingBody business={business} services={services} onRetry={onRetry} />
              )}
            </div>
          </div>
          {ready && (
            <div className="slip__stub">
              <Struck text={values['book.mark']} filled className="slip__mark" />
              <a className="btn btn--primary btn--large" href="#book" onClick={bookLink(onBook)}>
                Choose an appointment
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** The three steps, each number struck into a small stamp. */
function Steps({ autoConfirm }: { autoConfirm: boolean }) {
  return (
    <ol className="book__steps">
      <li>
        <span className="book__n" aria-hidden="true">
          <span>1</span>
        </span>
        <span className="book__step">Choose an appointment</span>
        <span className="book__text">A consultation, a fitting or a repair look — each with its real length and fee, paid at the studio.</span>
      </li>
      <li>
        <span className="book__n" aria-hidden="true">
          <span>2</span>
        </span>
        <span className="book__step">Pick a time</span>
        <span className="book__text">Only times the jeweller is really free are shown, in the studio’s local time.</span>
      </li>
      <li>
        <span className="book__n" aria-hidden="true">
          <span>3</span>
        </span>
        {autoConfirm ? (
          <>
            <span className="book__step">Confirm it’s you</span>
            <span className="book__text">
              {__BOOKING_DEMO__ ? 'In this demo no email is sent: any 6 digits confirm it.' : 'We email you a 6-digit code — no account, no password.'}
            </span>
          </>
        ) : (
          <>
            {/* The jeweller confirms each booking: the last step sends a request, and says so. */}
            <span className="book__step">Send your request</span>
            <span className="book__text">
              {__BOOKING_DEMO__
                ? 'In this demo no email is sent: any 6 digits send it, and you confirm it yourself in the dashboard.'
                : 'A 6-digit email code sends it — no account needed. The jeweller reads your request and confirms by email.'}
            </span>
          </>
        )}
      </li>
    </ol>
  );
}

function BookingBody({ business, services, onRetry }: Omit<BookingSectionProps, 'values' | 'onBook'>) {
  const notConfigured =
    engine.mode === 'unconfigured' ||
    (business.status === 'error' && business.error.code === 'NOT_CONFIGURED') ||
    (services.status === 'error' && services.error.code === 'NOT_CONFIGURED');
  if (notConfigured) {
    return (
      <ContactInstead
        business={business.status === 'ready' ? business.data : null}
        title="Online booking is not available yet"
        text="We're setting up online booking. In the meantime, please call or email the studio to book an appointment."
      />
    );
  }

  if (business.status === 'loading' || services.status === 'loading') {
    return (
      <div className="book__loading" aria-busy="true">
        <p className="sr-only" role="status">
          Loading…
        </p>
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
      </div>
    );
  }

  const failed = business.status === 'error' ? business.error : services.status === 'error' ? services.error : null;
  if (failed) {
    if (failed.code === 'SCHEMA_MISSING' || failed.code === 'SCHEMA_INCOMPATIBLE') {
      return (
        <ContactInstead
          business={business.status === 'ready' ? business.data : null}
          title="Online booking is temporarily unavailable"
          text="Please call or email the studio and we'll find you a time."
        />
      );
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>{failed.code === 'NETWORK' ? "We couldn't reach the booking system. Please check your connection." : "We couldn't load the booking calendar just now."}</p>
      </Notice>
    );
  }

  if (business.status !== 'ready' || services.status !== 'ready') return null;

  if (!business.data.policies.onlineBookingEnabled) {
    return (
      <ContactInstead
        business={business.data}
        title="Book by phone or email for now"
        text="Online booking is switched off at the moment. Call or email the studio and we'll find you a time."
      />
    );
  }

  if (services.data.length === 0) {
    return (
      <ContactInstead
        business={business.data}
        title="Online booking opens soon"
        text="Appointments aren't listed online yet. Call or email the studio and we'll find you a time."
      />
    );
  }

  return null;
}
