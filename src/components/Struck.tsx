import type { ReactNode } from 'react';

/**
 * The one ornament: a struck mark — a hallmark punch's outline, a narrow cartouche with its four corners
 * cut, with a word or a few capitals struck into it. Two layers make the outline: the outer box is the
 * line's colour, the inner box the section's own surface (`--surface`), both clipped to the same
 * cut-corner shape (site.css `.struck`). It is struck as it arrives (`data-reveal`: slightly large, then pressed into place).
 *
 * As a section opener it repeats nothing the heading doesn't say, so it is decorative (`aria-hidden`).
 * `filled` strikes it solid in the metal (the maker's mark, the facts). Empty text renders nothing.
 */
export function Struck({ text, filled = false, className, children }: { text?: string; filled?: boolean; className?: string; children?: ReactNode }) {
  const word = (text ?? '').trim();
  if (!word && !children) return null;
  return (
    <span className={`struck${filled ? ' struck--filled' : ''}${className ? ` ${className}` : ''}`} aria-hidden={children ? undefined : true} data-reveal="">
      <span className="struck__in">{children ?? word}</span>
    </span>
  );
}
