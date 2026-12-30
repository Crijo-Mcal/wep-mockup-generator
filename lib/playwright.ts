import { chromium } from "playwright";
import { ActionResult } from "@/app/action";
import { isValidUrl, isInternalip } from "./linkValidation";


import { Devices } from "@/app/action";

const deviceSizes: Record<Devices, { width: number; height: number }> = {
    desktop: { width: 1495, height: 718 },
    mobile: { width: 430, height: 777 },
    tablet: { width: 768, height: 1024 },
};


export async function desktopScreenshot(link: string, devices: Devices[]): Promise<ActionResult> {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.setDefaultTimeout(15000);

    const images: { imageBase64: string; device: Devices }[] = [];


    try {

        //validation 1
        await page.route("**/*", async (route) => {
            const url = route.request().url();
            const validateUrl = await isValidUrl(url);

            if (validateUrl.success == false) {
                return route.abort();
            }

            return route.continue();
        })

        // validation 2
        let hasInternalIp = false;
        page.on("response", async (response) => {

            const address = await response.serverAddr();
            const ipAddress = address?.ipAddress;

            if (ipAddress && isInternalip(ipAddress)) {
                hasInternalIp = true;
            }
        });

        await page.goto(link, { waitUntil: "networkidle" });

        await page.addStyleTag({
            content: `#modal-cookies,#onetrust-consent-sdk,#CybotCookiebotDialog,#usercentrics-root { display: none !important; }`,
        });

        for (const device of devices) {
            const { width, height } = deviceSizes[device];
            await page.setViewportSize({ width, height });
            await page.waitForTimeout(6500);
            const image = await page.screenshot();

            images.push({ imageBase64: image.toString("base64"), device });
        }

        if (hasInternalIp) throw new Error();

        return {
            link: link,
            invalid: "success",
            images: images,
        };
    } catch {
        return {
            link: link,
            invalid: "capture_failed",
            errorMessage: 'Failed to take a screenshot',
        };
    } finally {
        await browser.close();
    }

}