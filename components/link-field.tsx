import { Button } from "@/components/button";
import { AlertCircleIcon, ArrowRightIcon, LinkIcon } from "@/components/icons";

// The link field on Home (design README section 5, values from artboards
// 01-home and 02-home-invalid-link).
// Presentation only: no action, no name, no value, no event handlers.
//
// Layout:
// - sm and up (as drawn): one 56px box with the link icon, the input and the
//   primary button inside it on the right.
// - below sm (README "recommended for small screens"): the box holds only the
//   icon and input; the button drops below it at full width and 48px tall.
// To get both from one markup, the outer div draws the box from sm up, and the
// inner div draws it below sm.

type LinkFieldProps = {
  /**
   * Shows the "invalid link" look: accent border and the message under the field.
   * The component does not decide this itself; whoever renders it passes the value.
   */
  invalid?: boolean;
};

export function LinkField({ invalid = false }: LinkFieldProps) {
  // The box border: accent when invalid, line-strong otherwise.
  // Each box only draws its border at its own screen size (see the note above).
  const outerBorder = invalid ? "sm:border-accent" : "sm:border-line-strong";
  const innerBorder = invalid ? "border-accent" : "border-line-strong";

  return (
    // TODO(saya): connect this form to the Server Action (Milestone 3).
    <form className="mt-10 flex w-full max-w-[640px] flex-col gap-3">
      <label htmlFor="url" className="sr-only">
        Website link
      </label>

      <div
        className={`flex flex-col gap-3 sm:h-14 sm:flex-row sm:items-center sm:rounded-xl sm:border sm:bg-surface sm:p-1.5 sm:pl-4 sm:focus-within:border-accent sm:focus-within:ring-3 sm:focus-within:ring-accent/22 ${outerBorder}`}
      >
        <div
          className={`flex h-14 min-w-0 flex-1 items-center gap-3 rounded-xl border bg-surface px-4 focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/22 sm:h-full sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:focus-within:ring-0 ${innerBorder}`}
        >
          <LinkIcon size={20} className="shrink-0 text-muted" />
          {/* TODO(saya): give the input a name so the form sends the URL. */}
          <input
            id="url"
            type="text"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://your-site.vercel.app"
            // Tells screen readers the value is wrong, and which text explains why.
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "url-error" : undefined}
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-base text-fg outline-none placeholder:text-muted"
          />
        </div>

        {/* TODO(saya): make this the submit button once the form is connected. */}
        <Button variant="primary" className="max-sm:h-12 max-sm:w-full">
          Create mockup
          <ArrowRightIcon size={18} />
        </Button>
      </div>

      {/* TODO(saya): show this message when the Server Action says the link is invalid. */}
      {invalid && (
        <p id="url-error" role="alert" className="flex items-start gap-2 text-left text-base text-accent">
          <AlertCircleIcon size={18} className="mt-px shrink-0" />
          <span>
            Invalid link format. Use a full address that starts with https://, for example
            https://your-site.com.
          </span>
        </p>
      )}
    </form>
  );
}
