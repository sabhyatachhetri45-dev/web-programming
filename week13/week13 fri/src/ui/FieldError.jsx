import { AlertCircle } from 'lucide-react';

// Red-pencil validation note. The id lets the input point at it with aria-describedby.
export function FieldError({ id, children }) {
  if (!children) return null;

  return (
    <p id={id} className="pencil-error">
      <AlertCircle className="pencil-error__icon" aria-hidden="true" />
      {children}
    </p>
  );
}
