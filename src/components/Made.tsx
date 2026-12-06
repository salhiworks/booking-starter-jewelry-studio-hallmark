import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Struck } from './Struck';

/**
 * How a commission comes together, on the workroom's slate: the owner's steps numbered in gold, the
 * first tagged "The part you book", and a ruled box saying what a booking reserves — the consultation,
 * never a ring, metal or a making date. Beside them ONE tall photograph. No promised making time.
 */
export function Made({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const items = values['made.items'];
  const photo = values['made.photo'];
  const booked = values['made.booked'].trim();
  return (
    <section className={`made section${photo ? '' : ' made--text'}`} id="made" aria-labelledby="made-title">
      <div className="shell made__grid">
        <div className="made__body">
          <Struck text={values['made.mark']} />
          <h2 id="made-title" className="section-title" data-reveal="">
            <Emphasis text={values['made.title']} />
          </h2>
          {items.length > 0 && (
            <ol className="steps" role="list">
              {items.map((item, i) => (
                <li className={`step${i === 0 ? ' step--booked' : ''}`} key={`${i}-${item.title}`} data-reveal="">
                  <span className="step__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="step__body">
                    <h3 className="step__title">
                      {item.title}
                      {i === 0 && booked && <span className="step__tag">{booked}</span>}
                    </h3>
                    {item.text && <p className="step__text">{item.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          )}
          {values['made.reserve'] && <p className="made__reserve">{values['made.reserve']}</p>}
        </div>
        {photo && (
          <figure className="made__photo" data-reveal="">
            <Photo image={photo} sizes="(min-width: 1200px) 34rem, (min-width: 960px) 40vw, 100vw" />
            {!ownerFields.includes('made.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}
