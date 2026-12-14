import type {ComponentProps} from "react";

// Buttons from design README section 5.
// - primary:   the only filled accent element ("Create mockup", "Try again")
// - secondary: "Download PNG", "Use a new link", "Use another link", "New link"
// - ghost:     "Cancel"
//
// This is a presentation component only: it has no onClick of its own.
// It passes every normal <button> attribute through (...props), so the
// behavior can be attached later from wherever the button is used.

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
};

// Shared by all variants: 44px tall, radius 8, 14px/1 semibold, 2px accent focus ring.
const base =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border text-base leading-none font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-accent px-5 text-canvas hover:bg-accent-hover",
  secondary: "border-line-strong bg-line px-4 text-fg hover:bg-line-strong",
  ghost: "border-transparent bg-transparent px-4 text-muted hover:text-fg",
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
