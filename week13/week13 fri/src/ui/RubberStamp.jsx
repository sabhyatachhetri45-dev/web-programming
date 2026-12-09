// Decorative only: the success message next to it already says the same thing to screen readers.
// Re-key it from the parent to make it thump again on the next successful submit.
export function RubberStamp({ word, className = '' }) {
  return (
    <span className={`stamp ${className}`} aria-hidden="true">
      <span className="stamp__word">{word}</span>
      <span className="stamp__date">wk 13 · fri</span>
    </span>
  );
}
