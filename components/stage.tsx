import type {ReactNode, Ref} from "react";

// The background a mockup stands on (changed from design README section 5).
// `relative` lets the device inside be positioned with percentages of the stage.

// All backgrounds, by name. To offer a new one, add it here:
// it also appears as an option in BackgroundPicker.
export const backgrounds = {
  // The checkerboard: shows that the PNG background is transparent
  transparent: `
    conic-gradient(#4a515d 25%, transparent 0 50%, #4a515d 0 75%, transparent 0) 0 0 / 16px 16px,
    #2e333b
  `,
  // For dark websites: dark, with an orange glow at the top right and the bottom left
  dark: `
    radial-gradient(circle at 85% 10%, rgb(255 106 51 / 0.7), transparent 52%),
    radial-gradient(circle at 5% 100%, rgb(255 106 51 / 0.3), transparent 45%),
    #23272f
  `,
  // For light websites: warm off-white, with a soft sage green glow in the same two corners
  light: `
    radial-gradient(circle at 85% 10%, rgb(138 160 122 / 0.65), transparent 55%),
    radial-gradient(circle at 5% 100%, rgb(176 190 156 / 0.6), transparent 50%),
    #e8e8dc
  `,
};

// "transparent" | "dark" | "light", and every name added later
export type BackgroundName = keyof typeof backgrounds;

type StageProps = {
  background?: BackgroundName;
  /** Points to the element that has the background. */
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
};

export function Stage({background = "dark", ref, children}: StageProps) {
  return (
    <div
      ref={ref}
      className="relative aspect-4/3 overflow-hidden rounded-[10px] sm:aspect-16/10"
      style={{background: backgrounds[background]}}
    >
      {children}
    </div>
  );
}
