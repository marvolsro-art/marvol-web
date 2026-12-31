import React from 'react';

const ZELENA_DOMACNOSTIAM_TEST_REGEX =
  /(Zelen(?:á|ej|ú|ou)\s+domácnostiam(?:\s+II(?![A-Za-zÀ-ž0-9]))?)/i;
const ZELENA_DOMACNOSTIAM_SPLIT_REGEX =
  /(Zelen(?:á|ej|ú|ou)\s+domácnostiam(?:\s+II(?![A-Za-zÀ-ž0-9]))?)/gi;

/**
 * Zvýrazní všetky výskyty „Zelená domácnostiam“ (vrátane „Zelená domácnostiam II“
 * a skloňovaných tvarov) v čistom texte bez zásahu do zdrojových dát pre JSON-LD.
 */
export function highlightZelenaDomacnostiam(
  text: string,
  className = 'text-emerald-400'
): React.ReactNode {
  if (!ZELENA_DOMACNOSTIAM_TEST_REGEX.test(text)) {
    return text;
  }

  const parts = text.split(ZELENA_DOMACNOSTIAM_SPLIT_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    return idx % 2 === 1 ? (
      <span key={idx} className={className}>
        {part}
      </span>
    ) : (
      part
    );
  });
}
