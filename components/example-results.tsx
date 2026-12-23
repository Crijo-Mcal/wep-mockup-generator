import Image from "next/image";

// "Example results" block on Home (design README section 6, artboard 01-home).
// Shows what the four templates look like: one wide stage for Template 1,
// then a grid of three stages for Templates 2 to 4.
//
// The pictures are static example images in public/examples/ (made in Claude Design).
// Each image has the same aspect ratio as its stage (2.1:1 and 16:10), so `fill`
// covers the stage without cropping anything important.

const smallExamples = [
  {
    number: "02",
    title: "Phone",
    src: "/examples/template-2-phone.png",
    alt: "Example of Template 2: a website shown in a phone frame",
  },
  {
    number: "03",
    title: "Desktop",
    src: "/examples/template-3-desktop.png",
    alt: "Example of Template 3: a website shown in a desktop browser frame",
  },
  {
    number: "04",
    title: "Monitor",
    src: "/examples/template-4-monitor.png",
    alt: "Example of Template 4: a website shown on a monitor with a stand",
  },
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
      <div className="relative aspect-[2.1/1] overflow-hidden rounded-2xl bg-stage">
        <Image
          src="/examples/template-1-desktop-tablet-phone.png"
          alt="Example of Template 1: a website shown on a desktop browser, a tablet and a phone"
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          // Visible right away on Home, so do not wait for lazy loading
          loading="eager"
          className="object-cover"
        />
      </div>
      <Caption number="01" title="Desktop + Tablet + Phone" />

      {/* Templates 2–4: as many 280px+ columns as fit (3 on desktop, 1 on mobile) */}
      <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-6 gap-y-8">
        {smallExamples.map((example) => (
          <li key={example.number}>
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-stage">
              <Image
                src={example.src}
                alt={example.alt}
                fill
                sizes="(min-width: 1024px) 304px, 100vw"
                className="object-cover"
              />
            </div>
            <Caption number={example.number} title={example.title} />
          </li>
        ))}
      </ul>
    </section>
  );
}
