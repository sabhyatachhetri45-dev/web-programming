// A row of printed tick-box buttons where exactly one is chosen (pace, lecture quality, …).
// They're buttons rather than radios in the original exercise, so aria-pressed carries the state.
export function OptionGroup({ id, label, options, value, onChange, columns = '3', question = false }) {
  const labelId = `${id}-label`;

  return (
    <div className="field" role="group" aria-labelledby={labelId}>
      <p id={labelId} className={question ? 'field-label field-label--question' : 'field-label'}>
        {label}
      </p>
      <div className={`choice-row choice-row--${columns}`}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className="choice choice--button"
          >
            <span className="choice__box" aria-hidden="true" />
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
