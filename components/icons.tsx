import type {SVGProps} from "react";

// The 8 icons from design-handoff/icons/ as React components.
// All share one base: 24x24 viewBox, stroke="currentColor" (so the color comes
// from the parent's text color, e.g. text-muted), no fill, round caps and joins.
// Icons are decorative by default (aria-hidden): the text next to them says what they mean.

type IconProps = SVGProps<SVGSVGElement> & {
  /** Rendered width and height in px. Design sizes: 14, 16, 18, 20, 28. */
  size?: number;
};

function IconBase({
  size = 24,
  strokeWidth = 1.75,
  children,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Inside the link field (20, muted) */
export function LinkIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93" />
      <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07" />
    </IconBase>
  );
}

/** Primary button "Create mockup" (18). Design stroke: 2 */
export function ArrowRightIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </IconBase>
  );
}

/** "Download PNG" buttons (18). Design stroke: 2 */
export function DownloadIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2} {...props}>
      <path d="M12 4v11" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 20h14" />
    </IconBase>
  );
}

/** "Use a new link", "New link", "Try again" (18). Design stroke: 2 */
export function RotateCcwIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2} {...props}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </IconBase>
  );
}

/** Error icon box (28, accent) */
export function AlertTriangleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
      <path d="M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.6h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
    </IconBase>
  );
}

/** Validation message (18, accent) */
export function AlertCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16h.01" />
    </IconBase>
  );
}

/** URL chip and loading link (14 or 16, muted) */
export function GlobeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18" />
    </IconBase>
  );
}

/** Completed loading step (12, in a filled circle). Design stroke: 2, or 3.5 inside a step circle */
export function CheckIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2} {...props}>
      <path d="m5 12 5 5L20 7" />
    </IconBase>
  );
}

/** "Things to check" on the Error screen (18). Not part of the design handoff */
export function ChevronDownIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2} {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  );
}
