/**
 * The studio's mark: a small cast ingot seen from above — a bar with bevelled sides and one corner cut,
 * the way a punch's outline is cut. Decorative (the name beside it is the text).
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
      <path className="mark__bar" d="M4 10.5h20.5L28 14v7.5H4Z" />
      <path d="M7.5 13.5h15.5l1.75 1.75v3.25H7.5Z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" opacity=".55" />
      <path d="M4 10.5h20.5L28 14v7.5H4Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}
