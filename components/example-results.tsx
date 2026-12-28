import Image from "next/image";

// "Example results" block on Home (design README section 6, artboard 01-home).
// Shows what the four templates look like: a large picture for Template 1,
// then a grid of three for Templates 2 to 4.
//
// The pictures in public/examples/ are real results of this app, made from crijolise.com
// with the dark background. To refresh them, download the four PNGs again from /results.
// Each image has the same aspect ratio as its box (16:10), so `fill` crops nothing.

const smallExamples = [
  {
    number: "02",
    title: "Desktop",
    src: "/examples/template-2-desktop.webp",
    alt: "Example of Template 2: a website shown on a laptop",
  },
  {
    number: "03",
    title: "Tablet",
    src: "/examples/template-3-tablet.webp",
    alt: "Example of Template 3: a website shown on a tablet",
  },
  {
    number: "04",
    title: "Phone",
    src: "/examples/template-4-phone.webp",
    alt: "Example of Template 4: a website shown on a phone",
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

      {/* Template 1: the large one */}
      <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-surface">
        <Image
          src="/examples/template-1-desktop-tablet-phone.webp"
          alt="Example of Template 1: a website shown on a laptop, a tablet and a phone"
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
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-surface">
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
