/** Decorative vertical lines from the original design. */
export function GuideLines() {
  return (
    <div aria-hidden className="pointer-events-none">
      <div className="fixed inset-y-0 left-1/2 -z-10 w-px bg-border" />
    </div>
  );
}
