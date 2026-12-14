import { ExampleResults } from "@/components/example-results";
import { LinkField } from "@/components/link-field";

// The Home screen (design README section 6, artboards 01-home and 02-home-invalid-link).
// Used by "/" and by the temporary preview route "/preview/home-invalid".

type HomeScreenProps = {
  /** Passed on to the link field: shows the "invalid link" message. */
  invalid?: boolean;
};

export function HomeScreen({ invalid = false }: HomeScreenProps) {
  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Hero backdrop: 64px grid in `line` at 70%, 640px tall, fading out toward the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-160 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[64px_64px] opacity-70 mask-[linear-gradient(#000,transparent)]"
      />

      <main className="relative mx-auto w-full max-w-[1184px] px-4 pb-30 sm:px-8">
        <section className="flex flex-col items-center pt-28 text-center">
          {/* Hero headline: 72/72 from sm up, 44/46 on small screens (README recommendation) */}
          <h1 className="font-display text-4xl font-bold tracking-[-0.045em] text-balance sm:text-6xl">
            From link to mockup.
          </h1>
          <p className="mt-7 max-w-[520px] text-lg text-pretty text-muted">
            Paste a deployed project link and download device mockups of it as PNG.
          </p>

          <LinkField invalid={invalid} />
        </section>

        <ExampleResults />
      </main>
    </div>
  );
}
