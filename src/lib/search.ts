export type SearchEntry = {
  id: string;
  title: string;
  description: string;
  context: string;
  href: string;
  keywords: string[];
  preferExactKeywords?: boolean;
};

export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const auxiliaryWords = new Set(['como', 'que', 'es', 'el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'en', 'para', 'con', 'al', 'y']);

export function searchTerms(query: string): string[] {
  return normalizeSearch(query).replace(/[¿¡]|(?<!\?)\?(?![:?.])|(?<=[\p{L}\p{N}])!+(?=\s|$)/gu, ' ').split(/\s+/)
    .filter((term) => term.length > 0 && !auxiliaryWords.has(term));
}

export function prepareSearchIndex(entries: readonly SearchEntry[]) {
  return entries.map((entry, position) => ({
    entry, position,
    title: normalizeSearch(entry.title),
    keywords: entry.keywords.map(normalizeSearch),
    text: normalizeSearch([entry.title, entry.description, entry.context, ...entry.keywords].join(' ')),
  }));
}

export type PreparedSearchIndex = ReturnType<typeof prepareSearchIndex>;

export function searchPreparedEntries(index: PreparedSearchIndex, query: string): SearchEntry[] {
  if (!query.trim()) return index.map((item) => item.entry);
  const terms = searchTerms(query);
  if (terms.length === 0) return [];
  const phrase = terms.join(' ');
  const literal = normalizeSearch(query);
  const nullableType = terms.length === 1 && literal === phrase + '?';
  return index
    .map(({entry, position, title, keywords, text}) => {
      if (!terms.every((term) => text.includes(term))) return null;
      const exactNullable = nullableType && keywords.includes(literal);
      const exactKeyword = title !== phrase && keywords.includes(phrase);
      const score = (title === phrase ? 1000 : title.startsWith(phrase) ? 100 : 0)
        + (exactKeyword ? (entry.preferExactKeywords ? 110 : 10) : 0) + terms.reduce(
        (sum, term) => sum + (title === term ? 10 : title.startsWith(term) ? 5 : 1),
        0,
      );
      return {entry, score, position, exactNullable};
    })
    .filter((result) => result !== null)
    .sort((a, b) => Number(b.exactNullable) - Number(a.exactNullable) || b.score - a.score || a.position - b.position)
    .map(({entry}) => entry);
}

export function searchEntries(entries: readonly SearchEntry[], query: string): SearchEntry[] {
  return searchPreparedEntries(prepareSearchIndex(entries), query);
}
