/** Splits `text` around `phrase` and wraps the phrase. */
export function Highlight({
  text,
  phrase,
  className,
}: {
  text: string;
  phrase: string | null;
  className: string;
}) {
  const start = phrase ? text.indexOf(phrase) : -1;
  if (!phrase || start < 0) return text;

  return (
    <>
      {text.slice(0, start)}
      <span className={className}>{phrase}</span>
      {text.slice(start + phrase.length)}
    </>
  );
}
