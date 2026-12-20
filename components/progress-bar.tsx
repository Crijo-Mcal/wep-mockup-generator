// Loading progress bar (design README sections 5 and 9, artboard 04-loading).
// A 4px track in `line` with a 35% wide accent segment sliding left to right.
// It does not show a real percentage: it only says "still working".
// Decorative (aria-hidden): the step list next to it carries the meaning.

export function ProgressBar() {
  return (
    <div
      aria-hidden="true"
      className="relative h-1 w-full overflow-hidden rounded-full bg-line"
    >
      {/* animate-progress is defined in globals.css (@theme, section 4) */}
      <span className="block h-full w-[35%] animate-progress rounded-full bg-accent" />
    </div>
  );
}
