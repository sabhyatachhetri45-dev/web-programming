// Top of each section: a label-maker strip, the section heading (the nav focuses it), and any actions.
export function ViewHead({ icon: Icon, kicker, headingId, title, actions, children }) {
  return (
    <header className="view-head">
      <div className="view-head__text">
        <p className="label-tape">
          <Icon className="label-tape__icon" aria-hidden="true" />
          <span>{kicker}</span>
        </p>
        <h2 id={headingId} tabIndex={-1} className="view-head__title">
          {title}
        </h2>
        {children}
      </div>
      {actions && <div className="view-head__actions">{actions}</div>}
    </header>
  );
}
