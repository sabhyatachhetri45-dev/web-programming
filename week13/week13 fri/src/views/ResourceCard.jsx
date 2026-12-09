import { ArrowRight } from 'lucide-react';

// One index card in the card box at the bottom; clicking it opens that section.
export function ResourceCard({ card, isCurrent, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-current={isCurrent ? 'true' : undefined}
      className="index-card"
    >
      <span className="index-card__tab">{card.weight}</span>
      {isCurrent && <span className="index-card__viewing">Viewing</span>}
      <span className="index-card__body">
        <span className="index-card__title">{card.title}</span>
        <span className="index-card__desc">{card.description}</span>
      </span>
      <span className="index-card__cta">
        <span>Jump to Section</span>
        <ArrowRight aria-hidden="true" />
      </span>
    </button>
  );
}
