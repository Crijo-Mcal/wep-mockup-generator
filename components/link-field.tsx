"use client";

import {Button} from "@/components/button";
import {AlertCircleIcon, ArrowRightIcon, LinkIcon} from "@/components/icons";
import {ActionResult} from "@/app/action";
import {Dispatch, SetStateAction} from "react";

export type LinkFieldProps = {
  state: ActionResult;
  validation: (payload: FormData) => void;
  pending: boolean;
  setLoadingUrl: Dispatch<SetStateAction<string>>;
};

export function LinkField({
  state,
  validation,
  pending,
  setLoadingUrl,
}: LinkFieldProps) {
  // A message from the action (for example: the field is empty) turns the field orange.
  const hasError = Boolean(state.errorMessage);

  // The box border: accent when there is an error, line-strong otherwise.
  // Each box only draws its border at its own screen size (see the note above).
  const outerBorder =
    hasError
      ? "sm:border-accent"
      : "sm:border-line-strong";
  const innerBorder =
    hasError ? "border-accent" : "border-line-strong";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const url = formData.get("url")?.toString() ?? "";
    setLoadingUrl(url);
  }

  return (
    <form
      onSubmit={handleSubmit}
      action={validation}
      className="mt-10 flex w-full max-w-[640px] flex-col gap-3"
    >
      <label htmlFor="url" className="sr-only">
        Website link
      </label>

      <div
        className={`flex flex-col gap-3 sm:h-14 sm:flex-row sm:items-center sm:rounded-xl sm:border sm:bg-surface sm:p-1.5 sm:pl-4 sm:focus-within:border-accent sm:focus-within:ring-3 sm:focus-within:ring-accent/22 ${outerBorder}`}
      >
        <div
          className={`flex h-14 min-w-0 items-center gap-3 rounded-xl border bg-surface px-4 focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/22 sm:h-full sm:flex-1 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:focus-within:ring-0 ${innerBorder}`}
        >
          <LinkIcon size={20} className="shrink-0 text-muted" />

          {/* 16px on touch screens, because iPhone browsers zoom in on smaller inputs. 14px with a mouse. */}
          <input
            name="url"
            id="url"
            type="text"
            inputMode="url"
            defaultValue={state.invalid !== "success" ? state.link : ""}
            autoComplete="off"
            disabled={pending}
            spellCheck={false}
            placeholder="https://your-site.vercel.app"
            aria-invalid={hasError || undefined}
            aria-describedby={
              hasError ? "url-error" : undefined
            }
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-md text-fg outline-none pointer-fine:text-base placeholder:text-muted"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="max-sm:h-12 max-sm:w-full"
          disabled={pending}
        >
          Create mockup
          <ArrowRightIcon size={18} />
        </Button>
      </div>

      {hasError && (
        <p
          id="url-error"
          role="alert"
          className="flex items-start gap-2 text-left text-base text-accent"
        >
          <AlertCircleIcon size={18} className="mt-px shrink-0" />
          <span>{state.errorMessage}</span>
        </p>
      )}
    </form>
  );
}
