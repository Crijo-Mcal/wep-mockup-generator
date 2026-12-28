"use client";
import {Button} from "@/components/button";
import {FadeIn} from "@/components/fade-in";
import {GlobeIcon} from "@/components/icons";
import {LoadingSteps} from "@/components/loading-steps";
import {ProgressBar} from "@/components/progress-bar";
import {useEffect, useState} from "react";

// The Loading screen (design README section 6, artboard 04-loading).
// Order follows the artboard (title, then link), not the README text (link, then title).
// Only the progress bar keeps moving here. No spinners.

type LoadingScreenProps = {
  /** The link being captured, shown in full (with https://). */
  url?: string;
};

export function LoadingScreen({
  // TODO(saya): pass the link the user submitted
  url = "https://project-name.vercel.app",
}: LoadingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentStep((prevStep) => (prevStep < 3 ? prevStep + 1 : prevStep));
    }, 2000);

    return () => clearInterval(id);
  }, []);

  return (
    <main className="mx-auto w-full max-w-[1184px] flex-1 px-4 pt-18 pb-16 sm:px-8">
      <FadeIn>
        {/* role="status" + aria-live: screen readers announce changes inside this block */}
        <section
          role="status"
          aria-live="polite"
          className="mx-auto flex w-full max-w-[520px] flex-col items-center text-center"
        >
          <h1 className="font-display text-4xl font-bold tracking-[-0.035em] text-balance">
            Capturing your site…
          </h1>

          <p className="mt-6 flex max-w-full items-center gap-2 font-mono text-xs text-muted">
            <GlobeIcon size={14} className="flex-none" />
            <span className="truncate">{url}</span>
          </p>

          <div className="mt-6 w-full">
            <ProgressBar />
          </div>

          <LoadingSteps currentStep={currentStep} />

          <Button
            variant="primary"
            className="mt-10 h-12 min-w-40 px-8"
            onClick={() => window.location.reload()}
          >
            Cancel
          </Button>
        </section>
      </FadeIn>
    </main>
  );
}
