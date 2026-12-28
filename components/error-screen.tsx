import {Button} from "@/components/button";
import {FadeIn} from "@/components/fade-in";
import {ChevronDownIcon, GlobeIcon, RotateCcwIcon} from "@/components/icons";

// The Error screen. One layout for every kind of error:
// - "invalid_url":    the link itself is wrong, so trying the same link again won't help
// - "capture_failed": the link is fine, but the site could not be opened
// - "server_error":   the problem is on our side, so the link may be fine
// The title and the message are the focus. Everything else stays small and quiet.

export type ErrorType = "capture_failed" | "invalid_url" | "server_error";

type ErrorContent = {
  title: string;
  thingsToCheck: string[];
};

// Everything that differs between the errors lives here.
// Record: every ErrorType must have an entry, so a missing one is a type error.
const errorContent: Record<ErrorType, ErrorContent> = {
  invalid_url: {
    title: "This link isn't valid",
    thingsToCheck: [
      "It starts with https:// or http://.",
      "The domain has no typo and really exists.",
      "It is a public site, not localhost or a private address.",
    ],
  },
  capture_failed: {
    title: "Can't open this site",
    thingsToCheck: [
      "The address has a typo, or the site isn't deployed yet.",
      "The site is down or needs a login to open.",
      "The site's server blocks automated access.",
    ],
  },
  server_error: {
    title: "Something went wrong on our side",
    thingsToCheck: [
      "Your link is probably fine, so you don't need to change it.",
      "Wait a minute, then try again.",
    ],
  },
};

type ErrorScreenProps = {
  /** Which error to show. */
  type: ErrorType;
  /** The message from the server, shown under the title. */
  errorMessage?: string;
  /** The link that failed, shown in full (with https://). */
  url?: string;
  validation: (payload: FormData) => void;
};

export function ErrorScreen({
  type,
  errorMessage,
  url,
  validation,
}: ErrorScreenProps) {
  const {title, thingsToCheck} = errorContent[type];
  const canRetry = type !== "invalid_url";

  return (
    <main className="flex-1 px-6 py-24 sm:py-32">
      <FadeIn>
        <section className="mx-auto flex w-full max-w-[640px] flex-col items-center text-center">
          {/* The focus. role="alert": screen readers read this block out as soon as it appears */}
          <div role="alert" className="flex w-full flex-col items-center">
            <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-balance sm:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-[520px] text-xl font-medium text-pretty text-danger">
              {errorMessage}
            </p>

            {/* The link that failed: plain text, so it doesn't look like a button */}
            <p className="mt-4 flex max-w-full items-center gap-2 font-mono text-base text-muted">
              <GlobeIcon size={16} className="flex-none" />
              <span className="truncate">{url || "No link entered"}</span>
            </p>
          </div>

          <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:flex-row">
            {/* Only useful when the link itself is fine */}
            {canRetry && (
              <form action={validation}>
                <input type="hidden" name="url" value={url} />
                <Button
                  variant="primary"
                  type="submit"
                  className="h-12 px-6 max-sm:w-full"
                >
                  <RotateCcwIcon size={18} />
                  Try again
                </Button>
              </form>
            )}

            {/* The main button when it is the only one */}
            <Button
              variant={canRetry ? "secondary" : "primary"}
              className="h-12 px-6"
              onClick={() => window.location.reload()}
            >
              Use another link
            </Button>
          </div>

          {/* Closed by default, so it doesn't compete with the message. <details> needs no JavaScript */}
          <details className="group mt-10 w-full max-w-[440px] text-base text-muted">
            <summary className="mx-auto flex h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-line-strong px-5 leading-none font-medium text-fg hover:bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              Things to check
              {/* Points down when closed, up when open */}
              <ChevronDownIcon
                size={18}
                className="text-muted transition-transform group-open:rotate-180"
              />
            </summary>
            <ul className="mt-5 flex flex-col gap-2.5 text-center text-balance">
              {thingsToCheck.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </section>
      </FadeIn>
    </main>
  );
}
