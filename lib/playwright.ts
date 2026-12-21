import { chromium } from "playwright";
import { ActionResult } from "@/app/action";

import { Devices } from "@/app/action";

const deviceSizes: Record<Devices, { width: number; height: number }> = {
    desktop: { width: 1920, height: 1080 },
    mobile: { width: 375, height: 667 },
    tablet: { width: 768, height: 1024 },
};


export async function desktopScreenshot(link: string, devices: Devices[]): Promise<ActionResult> {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.setDefaultTimeout(15000);

    const images: { imageBase64: string; device: Devices }[] = [];


    try {
        await page.goto(link, { waitUntil: "networkidle" });

        for (const device of devices) {
            const { width, height } = deviceSizes[device];
            await page.setViewportSize({ width, height });
            await page.waitForTimeout(4000);
            const image = await page.screenshot();

            images.push({ imageBase64: image.toString("base64"), device });
        }

        return {
            link: link,
            invalid: "success",
            images: images,
        };
    } catch {
        return {
            link: link,
            invalid: "capture_failed",
            errorMessage: 'Failed to take a screenshot. Please check the URL and try again.',
        };
    } finally {
        await browser.close();
    }

}