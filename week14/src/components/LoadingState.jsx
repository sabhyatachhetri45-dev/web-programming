// The spinner is a little card back flipping over; the label is what screen readers hear.
export function LoadingState({ label, className = '' }) {
  return (
    <div className={`spinner-wrap ${className}`.trim()} role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
