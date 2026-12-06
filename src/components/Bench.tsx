import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Struck } from './Struck';

const lines = (text: string) =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

/**
 * The bench as a plan with its legend: the mark, the heading and a few sentences stand on the left; on
 * the right the bench photograph in its bezel and, under it like a drawing's legend, the REGISTER — what
 * comes to the bench, each line numbered in a small struck stamp, and what doesn't, each line marked
 * with an open cross. No name, credentials, years or reviews unless the owner adds their own.
 */
export function Bench({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const photo = values['bench.photo'];
  const takes = lines(values['bench.takes']);
  const declines = lines(values['bench.declines']);
  return (
    <section className={`bench section${photo ? '' : ' bench--text'}`} id="bench" aria-labelledby="bench-title">
      <div className="shell bench__layout">
        <header className="bench__head">
          <Struck text={values['bench.mark']} />
          <h2 id="bench-title" className="section-title" data-reveal="">
            <Emphasis text={values['bench.title']} />
          </h2>
          {values['bench.text'] && <p className="bench__text">{values['bench.text']}</p>}
        </header>
        <div className="bench__plan">
          {photo && (
            <figure className="bench__photo" data-reveal="">
              <Photo image={photo} sizes="(min-width: 960px) 56vw, 96vw" />
              {!ownerFields.includes('bench.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
            </figure>
          )}
          {(takes.length > 0 || declines.length > 0) && (
            <div className="bench__register">
              {takes.length > 0 && (
                <div className="bench__list">
                  <h3>{values['bench.takesLabel'] || 'At the bench'}</h3>
                  <ol role="list">
                    {takes.map((l, i) => (
                      <li key={l}>
                        <span className="bench__n" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {l}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {declines.length > 0 && (
                <div className="bench__list bench__list--no">
                  <h3>{values['bench.declinesLabel'] || 'Not here'}</h3>
                  <ul role="list">
                    {declines.map((l) => (
                      <li key={l}>
                        <span className="bench__x" aria-hidden="true" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
