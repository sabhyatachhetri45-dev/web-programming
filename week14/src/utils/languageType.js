// Each repo card's "type" (its frame colour in styles.css) comes from its GitHub language.
// Languages GitHub reports that aren't listed here fall back to the plain "normal" type.
const TYPE_BY_LANGUAGE = {
  javascript: 'spark',
  typescript: 'wave',
  html: 'flame',
  'html/css': 'flame',
  css: 'bloom',
  scss: 'bloom',
  python: 'leaf',
  'jupyter notebook': 'leaf',
  java: 'ember',
  kotlin: 'ember',
  c: 'steel',
  'c++': 'steel',
  'c#': 'steel',
  shell: 'steel',
  vue: 'leaf',
};

export function languageType(language) {
  if (!language) return 'normal';
  return TYPE_BY_LANGUAGE[language.toLowerCase()] ?? 'normal';
}
