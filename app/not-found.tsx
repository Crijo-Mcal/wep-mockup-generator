import {FadeIn} from "@/components/fade-in";
import Link from "next/link";

// The 404 page. Next.js shows this file by itself for any address that
// doesn't match a page, so nothing has to link to it.
// Not part of the design handoff: it follows the look of the Error screen.

export default function NotFound() {
  return (
    <main className="flex-1">
      <FadeIn>
        <section className="mx-auto flex w-full max-w-[600px] flex-col items-center px-6 py-24 text-center">
          <p className="font-mono text-base font-medium tracking-[0.08em] text-accent">
            404
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.035em] text-balance">
            Page not found
          </h1>

          <p className="mt-3 max-w-[440px] text-lg text-pretty text-muted">
            This page doesn&apos;t exist. Go back home to create a mockup.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-base leading-none font-semibold whitespace-nowrap text-canvas hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Back to home
          </Link>
        </section>
      </FadeIn>
    </main>
  );
}
