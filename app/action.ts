"use server";

import { linkValidation } from "@/lib/linkValidation";
import { takeScreenshots } from "@/lib/playwright";
import { type ActionResult } from "@/lib/type";



export async function controller(formData: FormData): Promise<ActionResult> {
  const input = formData.get("url")?.toString() ?? "";
  const inputTrimmed = input.trim();

  const validationResult = await linkValidation(inputTrimmed);

  if (validationResult.invalid !== "success") {
    return validationResult;
  }

  // If the link is valid, proceed to take a screenshot using Playwright
  const screenshotResult = await takeScreenshots(inputTrimmed, ["desktop", "mobile", "tablet"]);

  return screenshotResult;
}


