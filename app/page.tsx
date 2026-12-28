"use client";

import {ExampleResults} from "@/components/example-results";
import {FadeIn} from "@/components/fade-in";
import {LinkField} from "@/components/link-field";
import {useActionState, useState} from "react";
import {controller} from "@/app/action";
import {ActionResult} from "@/app/action";
import {LoadingScreen} from "@/components/loading-screen";
import {ErrorScreen} from "@/components/error-screen";
import {useResults} from "@/components/result";
import {useRouter} from "next/navigation";

// The Home screen (design README section 6, artboards 01-home and 02-home-invalid-link).
// Used by "/". The invalid-link look comes from the Server Action's state inside LinkField.

const initialState: ActionResult = {
  link: "",
  invalid: "initial",
};

export default function HomeScreen() {
  const [loadingUrl, setLoadingUrl] = useState("");
  const {setResult} = useResults();
  const router = useRouter();

  async function captureAndSave(prevState: ActionResult, formData: FormData) {
    const newResult = await controller(prevState, formData);

    if (newResult.invalid === "success") {
      setResult(newResult);
      router.push("/results");
    }

    return newResult;
  }

  const [state, validation, pending] = useActionState(
    captureAndSave,
    initialState,
  );

  if (pending) {
    return <LoadingScreen url={loadingUrl} />;
  }

  if (state.invalid !== "initial" && state.invalid !== "success") {
    return (
      <ErrorScreen
        url={loadingUrl}
        validation={validation}
        type={state.invalid}
        errorMessage={state.errorMessage}
      />
    );
  }

  // Back on Home with a message: show everything right away, without the intro again
  const animated = !state.errorMessage;

  return (
    <>
      <div className="relative flex-1 overflow-hidden">
        {/* Hero backdrop: 64px grid in `line` at 70%, 640px tall, fading out toward the bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-160 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[64px_64px] opacity-70 mask-[linear-gradient(#000,transparent)]"
        />

        <main className="relative mx-auto w-full max-w-[1184px] px-4 pb-30 sm:px-8">
          <section className="flex flex-col items-center pt-28 text-center">
            {/* Hero headline: 72/72 from sm up, 44/46 on small screens (README recommendation) */}
            <FadeIn animated={animated}>
              <h1 className="font-display text-4xl font-bold tracking-[-0.045em] text-balance sm:text-6xl">
                From link to mockup.
              </h1>
            </FadeIn>
            <FadeIn animated={animated} delay={0.08}>
              <p className="mt-7 max-w-[520px] text-lg text-pretty text-muted">
                Paste a deployed project link and download device mockups of it
                as PNG.
              </p>
            </FadeIn>

            <FadeIn
              animated={animated}
              delay={0.16}
              className="flex w-full justify-center"
            >
              <LinkField
                state={state}
                validation={validation}
                pending={pending}
                setLoadingUrl={setLoadingUrl}
              />
            </FadeIn>
          </section>

          <FadeIn animated={animated} delay={0.24}>
            <ExampleResults />
          </FadeIn>
        </main>
      </div>
    </>
  );
}
