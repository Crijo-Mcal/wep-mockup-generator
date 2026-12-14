// The page header (design README section 4).
// 72px tall on desktop, 56px on mobile, the name as text (no logo, no navigation),
// and a 1px bottom rule in `line`.

export function Header() {
  return (
    <header className="relative flex h-14 shrink-0 items-center border-b border-line px-4 sm:h-18 sm:px-8">
      <span className="font-display text-md font-semibold tracking-[-0.01em]">
        Web Mockup Generator
      </span>
    </header>
  );
}
