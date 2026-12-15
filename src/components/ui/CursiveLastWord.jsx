/**
 * Wraps the final word (including trailing punctuation) of a string
 * in the site's editorial Cormorant Garamond cursive typography.
 */
export default function CursiveLastWord({ text, className = "" }) {
  if (!text || typeof text !== "string") return null;
  const trimmed = text.trimEnd();
  const lastSpaceIdx = trimmed.lastIndexOf(" ");

  if (lastSpaceIdx === -1) {
    return (
      <span className={`editorial-cursive ${className}`}>{trimmed}</span>
    );
  }

  const lead = trimmed.slice(0, lastSpaceIdx + 1);
  const lastWord = trimmed.slice(lastSpaceIdx + 1);

  return (
    <>
      {lead}
      <span className={`editorial-cursive ${className}`}>{lastWord}</span>
    </>
  );
}
