"use server";

import { linkValidation } from "@/lib/linkValidation";
import { desktopScreenshot } from "@/lib/playwright";

export type Devices = "desktop" | "mobile" | "tablet";

export type ActionResult = {
  link?: string;
  invalid: "initial" | "success" | "invalid_url" | "capture_failed";
  errorMessage?: string;
  devices?: Devices[];
  images?: {
    imageBase64: string;
    device: Devices;
  }[];
};


export async function controller(prevState: ActionResult, formData: FormData): Promise<ActionResult> {
  const input = formData.get("url")?.toString() ?? "";
  const inputTrimmed = input.trim();

  const validationResult = await linkValidation(inputTrimmed);

  if (validationResult.invalid === "invalid_url" || validationResult.invalid === "initial") {
    return validationResult;
  }

  // If the link is valid, proceed to take a screenshot using Playwright
  const screenshotResult = await desktopScreenshot(inputTrimmed, ["desktop", "mobile", "tablet"]);

  return screenshotResult;
}


