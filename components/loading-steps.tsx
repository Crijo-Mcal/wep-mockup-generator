import {CheckIcon} from "@/components/icons";

// The step list on the Loading screen (design README section 5, artboard 04-loading).
// Each step is "done", "current" or "next", decided only by the `currentStep` prop:
// steps before it are done, the one at it is current, the ones after it are next.
// No state inside: the parent decides which step is current.

const steps = [
  "Validating the link",
  "Opening the site",
  "Capturing desktop and phone screenshots",
  "Building 4 mockup templates",
];

type LoadingStepsProps = {
  /** Index of the step in progress: 0, 1 or 2. */
  currentStep: number;
};

export function LoadingSteps({currentStep}: LoadingStepsProps) {
  return (
    <ol className="mt-8 flex w-full flex-col gap-3 text-left text-base leading-6">
      {steps.map((label, index) => {
        const status =
          index < currentStep
            ? "done"
            : index === currentStep
              ? "current"
              : "next";

        return (
          <li
            key={label}
            aria-current={status === "current" ? "step" : undefined}
            className={`flex items-center gap-3 ${
              status === "current" ? "font-medium text-fg" : "text-muted"
            }`}
          >
            <StepMarker status={status} />
            {label}
          </li>
        );
      })}
    </ol>
  );
}

// The 20px circle in front of each step.
function StepMarker({status}: {status: "done" | "current" | "next"}) {
  if (status === "done") {
    // Filled circle in line-strong with a 12px check
    return (
      <span
        aria-hidden="true"
        className="flex size-5 flex-none items-center justify-center rounded-full bg-line-strong text-fg"
      >
        <CheckIcon size={12} strokeWidth={3.5} />
      </span>
    );
  }

  if (status === "current") {
    // 2px accent ring with an 8px accent dot
    return (
      <span
        aria-hidden="true"
        className="flex size-5 flex-none items-center justify-center rounded-full border-2 border-accent"
      >
        <span className="block size-2 rounded-full bg-accent" />
      </span>
    );
  }

  // Next: hollow circle with a 2px line-strong ring
  return (
    <span
      aria-hidden="true"
      className="size-5 flex-none rounded-full border-2 border-line-strong"
    />
  );
}
