// The printed title row at the top of a form slip: a boxed tag ("Exercise 1", "Slide 6") and the heading.
export function SlipTitle({ tag, title, aside }) {
  return (
    <div className="slip-title">
      <div>
        <span className="slip-tag">{tag}</span>
        <h3 className="slip-title__heading">{title}</h3>
      </div>
      {aside}
    </div>
  );
}
