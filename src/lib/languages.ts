const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3b6fd4',
  JavaScript: '#d9a514',
  Python: '#3f7cac',
  Rust: '#c2652f',
  Swift: '#e8663d',
  Astro: '#7c4ddb',
  HTML: '#d1553b',
  CSS: '#6a4fbf',
  R: '#2b6cb0',
  Go: '#1aa1c4',
};

export function languageColor(language: string | null | undefined): string {
  return (language && LANGUAGE_COLORS[language]) || 'var(--ink-3)';
}
