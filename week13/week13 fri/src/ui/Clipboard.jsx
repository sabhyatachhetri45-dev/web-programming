// A kraft clipboard with a metal clip holding one printed form slip.
// `paper` picks the carbon-copy colour; extra sheets peeking underneath are drawn in CSS.
export function Clipboard({ id, paper = 'white', className = '', children }) {
  return (
    <div id={id} className={`clipboard ${className}`}>
      <span className="clipboard__clip" aria-hidden="true" />
      <div className={`slip slip--${paper}`}>{children}</div>
    </div>
  );
}
