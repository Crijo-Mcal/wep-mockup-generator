// "Example results" block on Home (design README section 6, artboard 01-home).
// Shows what the four templates look like: one wide stage for Template 1,
// then a grid of three stages for Templates 2 to 4.
//
// NOTE (Claude, Milestone 5–6): the device frames (browser, tablet, phone,
// monitor) are built in Milestone 5–6. Until then the stages are empty;
// the frames will be placed inside them with the positions from README section 7.

const smallExamples = [
  { number: "02", title: "Phone" },
  { number: "03", title: "Desktop" },
  { number: "04", title: "Monitor" },
];

function Caption({ number, title }: { number: string; title: string }) {
  return (
    <p className="mt-4 flex items-baseline gap-3">
      <span className="font-mono text-xs text-muted">{number}</span>
      <span className="text-base font-medium">{title}</span>
    </p>
  );
}

export function ExampleResults() {
  return (
    <section className="mx-auto mt-24 max-w-[960px]">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
          Example results
        </h2>
        <span className="font-mono text-xs text-muted">Each one downloads as PNG</span>
      </div>

      {/* Template 1: wide stage, 2.1:1 */}
      <div className="relative aspect-[2.1/1] overflow-hidden rounded-2xl bg-stage" />
      <Caption number="01" title="Desktop + Tablet + Phone" />

      {/* Templates 2–4: as many 280px+ columns as fit (3 on desktop, 1 on mobile) */}
      <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-6 gap-y-8">
        {smallExamples.map((example) => (
          <li key={example.number}>
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-stage" />
            <Caption number={example.number} title={example.title} />
          </li>
        ))}
      </ul>
    </section>
  );
}
