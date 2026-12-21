import {Button} from "@/components/button";
import {AlertTriangleIcon, RotateCcwIcon} from "@/components/icons";
import {UrlChip} from "@/components/url-chip";

// The Error screen (design README section 6, artboard 03-error-site-unreachable).
// Shown when the site could not be opened or captured.

const thingsToCheck = [
  "The address has a typo, or the site isn't deployed yet.",
  "The site is down or needs a login to open.",
  "The site's server blocks automated access.",
];

type ErrorScreenProps = {
  /** The link that failed, shown in full (with https://). */
  url?: string;
  validation: (payload: FormData) => void;
};

export function ErrorScreen({
  url = "https://project-name.vercel.app",
  validation,
}: ErrorScreenProps) {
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
          Can&apos;t open this site
        </h1>

        <p className="mt-3 max-w-[440px] text-lg text-muted text-pretty">
          Check the link and try again.
        </p>

        <UrlChip url={url} className="mt-5" />

        <div className="mt-8 w-full rounded-2xl border border-line bg-surface px-6 py-5 text-left">
          <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
            Things to check
          </h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-base text-fg">
            {thingsToCheck.map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="font-mono text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* TODO(saya): run the capture again with the same link */}
          <form action={validation}>
            <input type="hidden" name="url" value={url} />
            <Button variant="primary" type="submit">
              <RotateCcwIcon size={18} />
              Try again
            </Button>
          </form>

          {/* TODO(saya): go back to Home with an empty link field */}
          <a
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border text-base leading-none font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
            border-line-strong bg-line px-4 text-fg hover:bg-line-strong"
            href="/"
          >
            Use another link
          </a>
        </div>
      </section>
    </main>
  );
}
