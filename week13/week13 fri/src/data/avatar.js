// A drawn stand-in photo for the "Fill Demo Data" button, so the demo works without an upload.
const AVATAR_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" fill="#ffe5ec"/>
  <path d="M28 66c0-30 14-44 32-44s32 14 32 44v20H28z" fill="#22263f"/>
  <circle cx="60" cy="56" r="21" fill="#f3c9a8"/>
  <path d="M39 52c4-14 12-20 21-20s17 6 21 20c-9-6-21-8-42 0z" fill="#22263f"/>
  <circle cx="52" cy="58" r="2.2" fill="#22263f"/>
  <circle cx="68" cy="58" r="2.2" fill="#22263f"/>
  <path d="M54 67q6 5 12 0" stroke="#c42a3c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M18 120c3-22 20-33 42-33s39 11 42 33z" fill="#2341a6"/>
</svg>`;

export const SABHYATA_AVATAR_SVG = `data:image/svg+xml,${encodeURIComponent(AVATAR_MARKUP)}`;
