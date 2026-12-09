// `cells` draws the boxed character cells used for fixed-length codes like the student ID.
export function WizardField({ label, name, type = 'text', value, onChange, onBlur, error, placeholder, maxLength, inputMode, cells }) {
  const id = `wiz-${name}`;
  const inputClass = cells ? `paper-input cells-input cells-input--${cells}` : 'paper-input';

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={inputClass}
      />
      {error && (
        <span id={`${id}-err`} role="alert" className="pencil-error">
          {error}
        </span>
      )}
    </div>
  );
}
