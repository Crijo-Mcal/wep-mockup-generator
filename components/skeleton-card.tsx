// A placeholder result card while the mockups are being made
// (design README sections 5 and 9, artboard 04-loading).
// Same shell as a result card: a 16:10 stage, two text lines and a button-sized block.
// The `skeleton` class (globals.css) gives every block the shimmer.

export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-2">
      <div className="skeleton aspect-[16/10] rounded-[10px]" />
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <div className="skeleton h-3 w-[45%] rounded-md" />
          <div className="skeleton h-2.5 w-[70%] rounded-md" />
        </div>
        <div className="skeleton h-9 w-21 rounded-lg" />
      </div>
    </div>
  );
}
