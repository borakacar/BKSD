/**
 * Word-by-word entrance for above-the-fold headings. CSS only, so there is no
 * flash before hydration. The words stay real text for SEO and screen readers.
 */
export function IntroWords({
  text,
  startIndex = 0,
  className = "",
}: {
  text: string;
  startIndex?: number;
  className?: string;
}) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`}>
      <span
        className={`inline-block motion-safe:animate-word-in ${className}`}
        style={{ animationDelay: `${(startIndex + index) * 45}ms` }}
      >
        {word}
      </span>{" "}
    </span>
  ));
}
