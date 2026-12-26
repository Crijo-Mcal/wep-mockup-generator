"use client";

import {Button} from "@/components/button";
import {AlertTriangleIcon, RotateCcwIcon} from "@/components/icons";
import Link from "next/link";

// Next.js shows this file by itself when a page crashes unexpectedly (like a 500 page).
// Not part of the design handoff: it follows the look of the Error screen.
// A site that can't be opened is not a crash, so it is not handled here.

type ErrorPageProps = {
  retry: () => void;
};

export default function ErrorPage({retry}: ErrorPageProps) {
  return (
    <main className="flex-1">
      {/* role="alert": screen readers read this block out as soon as it appears */}
      <section
        role="alert"
        className="mx-auto flex w-full max-w-[600px] flex-col items-center px-6 py-24 text-center"
      >
        <div className="flex size-14 items-center justify-center rounded-2xl border border-accent/40 bg-accent/12 text-accent">
          <AlertTriangleIcon size={28} />
        </div>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.035em] text-balance">
          Something went wrong
        </h1>

        <p className="mt-3 max-w-[440px] text-lg text-pretty text-muted">
          The problem is on our side, not yours. Try again, or go back home.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="primary" onClick={() => retry()}>
            <RotateCcwIcon size={18} />
            Try again
          </Button>

          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-line-strong bg-line px-4 text-base leading-none font-semibold whitespace-nowrap text-fg hover:bg-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
