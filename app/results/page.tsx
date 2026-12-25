"use client";

import {BrowserFrame} from "@/components/browser-frame";
import {MobileFrame} from "@/components/mobile-frame";
import {RotateCcwIcon} from "@/components/icons";
import {ResultCard} from "@/components/result-card";
import {UrlChip} from "@/components/url-chip";
import {useResults} from "@/components/result";
import {useRouter} from "next/navigation";
import {useEffect} from "react";
import Link from "next/link";

// The Results page: /results
// (design README section 6, artboards 05-results-desktop and 06-results-mobile).
// Templates 2 and 3 so far.
// Templates 1 and 4, the "Transparent background" toggle and the sticky
// mobile toolbar come later in Milestone 6.

export default function ResultsPage() {
  const {result} = useResults();
  const url = result?.link ?? "";
  const router = useRouter();

  useEffect(() => {
    if (!result) router.replace("/");
  }, [result, router]);

  if (!result) return null;

  const desktop = result.images?.find((image) => image.device === "desktop");
  const mobile = result.images?.find((image) => image.device === "mobile");

  return (
    <main className="mx-auto w-full max-w-[1184px] flex-1 px-4 pt-6 pb-10 sm:px-8 sm:pt-14 sm:pb-18">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
        <div className="flex min-w-0 flex-col items-start gap-3">
          <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
            Your mockups are ready
          </h1>
          {/* Shown without https:// */}
          <UrlChip url={url.replace(/^https?:\/\//, "")} />
        </div>

        <Link
          href="/"
          aria-label="Use a new link"
          className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line-strong bg-line px-4 text-base leading-none font-semibold text-fg hover:bg-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <RotateCcwIcon size={18} />
          <span className="sm:hidden">New link</span>
          <span className="max-sm:hidden">Use a new link</span>
        </Link>
      </div>

      {/* Two columns on desktop, one on small screens */}
      <div className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(min(440px,100%),1fr))] gap-4 sm:mt-8 sm:gap-6">
        <ResultCard title="Template 2" subtitle="Phone only">
          {/* Placement on the stage (README section 7): left, top, width */}
          <div className="absolute top-[13%] left-[39%] w-[22%] sm:top-[8%] sm:left-[38%] sm:w-[24%]">
            <MobileFrame>
              <img
                src={`data:image/png;base64,${mobile?.imageBase64}`}
                alt={`Mobile screenshot of ${url}`}
                className="size-full object-cover object-top"
              />
            </MobileFrame>
          </div>
        </ResultCard>

        <ResultCard title="Template 3" subtitle="Desktop only">
          {/* Placement on the stage (README section 7): left, top, width */}
          <div className="absolute top-[18%] left-[12%] w-[76%] sm:top-[14%] sm:left-[14%] sm:w-[72%]">
            <BrowserFrame>
              <img
                src={`data:image/png;base64,${desktop?.imageBase64}`}
                alt={`Desktop screenshot of ${url}`}
                className="size-full object-cover object-top"
              />
            </BrowserFrame>
          </div>
        </ResultCard>
      </div>
    </main>
  );
}
