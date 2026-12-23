import type {ReactNode} from "react";

// The background a mockup stands on (design README section 5).
// Solid gray by default, checkerboard when the PNG background is transparent.
// `relative` lets the device inside be positioned with percentages of the stage.

type StageProps = {
  transparent?: boolean;
  children: ReactNode;
};

export function Stage({transparent = false, children}: StageProps) {
  const background = transparent
    ? "bg-line bg-[conic-gradient(var(--line-strong)_25%,transparent_0_50%,var(--line-strong)_0_75%,transparent_0)] bg-size-[16px_16px]"
    : "bg-stage";

  return (
    <div
      className={`relative aspect-4/3 overflow-hidden rounded-[10px] sm:aspect-16/10 ${background}`}
    >
      {children}
    </div>
  );
}
