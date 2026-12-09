import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyButton({ text, label = 'Copy Code' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={handleCopy} className="copy-button">
      {copied ? (
        <>
          <Check className="copy-button__icon copy-button__icon--done" aria-hidden="true" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="copy-button__icon" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
