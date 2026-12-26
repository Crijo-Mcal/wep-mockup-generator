"use client";

import type {ReactNode} from "react";
import {Button} from "@/components/button";
import {DownloadIcon} from "@/components/icons";
import {Stage, type BackgroundName} from "@/components/stage";
import {useRef} from "react";
import {toPng} from "html-to-image";

// One finished mockup (design README section 5, artboards 05 and 06):
// a stage with the devices, then the title and the download button.
// From sm up the button sits at the right; on small screens it drops below, full width.

type ResultCardProps = {
  title: string;
  subtitle: string;
  background?: BackgroundName;
  /** The device frames, already placed on the stage. */
  children: ReactNode;
};

export function ResultCard({
  title,
  subtitle,
  background,
  children,
}: ResultCardProps) {
  const mockupRef = useRef<HTMLDivElement>(null);

  async function handleDownload() {
    const element = mockupRef.current;
    if (!element) return;

    const image = await toPng(element, {
      pixelRatio: 2400 / element.offsetWidth,
      style: background === "transparent" ? {background: "none"} : undefined,
    });

    const link = document.createElement("a");
    link.href = image;
    link.download = `${title}.png`;
    link.click();
  }

  return (
    <article className="rounded-2xl border border-line bg-surface px-3 pt-3 pb-3.5 sm:pb-4">
      <Stage background={background} ref={mockupRef}>
        {children}
      </Stage>

      <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:px-1">
        <div className="max-sm:px-0.5">
          <h2 className="text-md font-semibold">{title}</h2>
          <p className="text-base text-muted">{subtitle}</p>
        </div>

        <Button
          variant="secondary"
          aria-label={`Download PNG, ${title}`}
          onClick={handleDownload}
        >
          <DownloadIcon size={18} />
          Download PNG
        </Button>
      </div>
    </article>
  );
}
