// Character counters stay grey while there's room, turn mustard when close, and red pencil at the limit.
export function countTone(length, nearAt, max) {
  if (length >= max) return 'char-count--over';
  if (length > nearAt) return 'char-count--near';
  return '';
}
