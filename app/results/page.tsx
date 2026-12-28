"use client";

import {BackgroundPicker} from "@/components/background-picker";
import {type BackgroundName} from "@/components/stage";
import {FadeIn} from "@/components/fade-in";
import {LaptopFrame} from "@/components/laptop-frame";
import {MobileFrame} from "@/components/mobile-frame";
import {RotateCcwIcon} from "@/components/icons";
import {ResultCard} from "@/components/result-card";
import {UrlChip} from "@/components/url-chip";
import {useResults} from "@/components/result";
import {TabletFrame} from "@/components/tablet-frame";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import Link from "next/link";

// The Results page: /results
// (design README section 6, artboards 05-results-desktop and 06-results-mobile).
// One background choice (BackgroundPicker) applies to all four templates.

export default function ResultsPage() {
  const {result} = useResults();
  const url = result?.link ?? "";
  const router = useRouter();
  const [backgroundOption, setBackgroundOption] =
    useState<BackgroundName>("transparent");

  useEffect(() => {
    if (!result) router.replace("/");
  }, [result, router]);

  if (!result) return null;

  const desktop = result.images?.find((image) => image.device === "desktop");
  const mobile = result.images?.find((image) => image.device === "mobile");
  const tablet = result.images?.find((image) => image.device === "tablet");

  return (
    <main className="mx-auto w-full max-w-[1184px] flex-1 px-4 pt-6 pb-10 sm:px-8 sm:pt-14 sm:pb-18">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
        <div className="flex min-w-0 flex-col items-start gap-3">
          <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
            Your mockups are ready
          </h1>
          {/* Shown without https:// */}
          <UrlChip url={url.replace(/^https?:\/\//, "")} />
          <BackgroundPicker
            selected={backgroundOption}
            onSelect={setBackgroundOption}
          />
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
        <FadeIn>
          <ResultCard
            title="Template 1"
            subtitle="Desktop + Tablet + Phone"
            background={backgroundOption}
          >
            {/* Laptop at the back, tablet and phone in front of it on the right.
                Later devices are drawn on top of earlier ones. */}
            <div className="absolute top-[13%] left-[4%] w-[72%] sm:top-[10%] sm:left-[4%] sm:w-[70%]">
              <LaptopFrame url={url}>
                <img
                  src={`data:image/png;base64,${desktop?.imageBase64}`}
                  alt={`Desktop screenshot of ${url}`}
                  className="size-full object-cover object-top"
                />
              </LaptopFrame>
            </div>
            <div className="absolute bottom-[8%] left-[62%] w-[20.5%] sm:left-[63%] sm:w-[19.5%]">
              <TabletFrame url={url}>
                <img
                  src={`data:image/png;base64,${tablet?.imageBase64}`}
                  alt={`Tablet screenshot of ${url}`}
                  className="size-full object-cover object-top"
                />
              </TabletFrame>
            </div>
            <div className="absolute bottom-[8%] left-[85.5%] w-[11%]">
              <MobileFrame url={url}>
                <img
                  src={`data:image/png;base64,${mobile?.imageBase64}`}
                  alt={`Mobile screenshot of ${url}`}
                  className="size-full object-cover object-top"
                />
              </MobileFrame>
            </div>
          </ResultCard>
        </FadeIn>

        <FadeIn delay={0.08}>
          <ResultCard
            title="Template 2"
            subtitle="Desktop only"
            background={backgroundOption}
          >
            {/* Not in the design: a laptop, centered on the stage */}
            <div className="absolute top-[19%] left-[8%] w-[84%] sm:top-[15%] sm:left-[11%] sm:w-[78%]">
              <LaptopFrame url={url}>
                <img
                  src={`data:image/png;base64,${desktop?.imageBase64}`}
                  alt={`Desktop screenshot of ${url}`}
                  className="size-full object-cover object-top"
                />
              </LaptopFrame>
            </div>
          </ResultCard>
        </FadeIn>

        <FadeIn delay={0.16}>
          <ResultCard
            title="Template 3"
            subtitle="Tablet only"
            background={backgroundOption}
          >
            {/* Not in the design. The tablet is centered: it is tall, so its width
                is small enough to keep the whole frame inside the stage. */}
            <div className="absolute top-[8%] left-[27.5%] w-[45%] sm:top-[7.5%] sm:left-[31%] sm:w-[38%]">
              <TabletFrame url={url}>
                <img
                  src={`data:image/png;base64,${tablet?.imageBase64}`}
                  alt={`Tablet screenshot of ${url}`}
                  className="size-full object-cover object-top"
                />
              </TabletFrame>
            </div>
          </ResultCard>
        </FadeIn>

        <FadeIn delay={0.24}>
          <ResultCard
            title="Template 4"
            subtitle="Phone only"
            background={backgroundOption}
          >
            {/* Placement on the stage (README section 7): left, top, width */}
            <div className="absolute top-[13%] left-[39%] w-[22%] sm:top-[10%] sm:left-[38%] sm:w-[24%]">
              <MobileFrame url={url}>
                <img
                  src={`data:image/png;base64,${mobile?.imageBase64}`}
                  alt={`Mobile screenshot of ${url}`}
                  className="size-full object-cover object-top"
                />
              </MobileFrame>
            </div>
          </ResultCard>
        </FadeIn>
      </div>
    </main>
  );
}
