import { useId, useState } from 'react';
import { Code2 } from 'lucide-react';
import { CopyButton } from './CopyButton.jsx';

// The source sits underneath the form like the carbon sheet in a duplicate pad.
export function CodeDrawer({ title, code }) {
  const [open, setOpen] = useState(false);
  const codeId = useId();

  return (
    <div className="code-drawer">
      <div className="code-drawer__bar">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={codeId}
          className="code-drawer__toggle"
        >
          <Code2 className="code-drawer__icon" aria-hidden="true" />
          <span>{open ? `Hide ${title} Code` : `Inspect ${title} Code`}</span>
        </button>
        {open && <CopyButton text={code} />}
      </div>

      {open && (
        <pre id={codeId} className="carbon-sheet code-drawer__code">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
