import type {ActionResult} from "@/app/action";

// One website screenshot, filling the screen of a device frame.
// Used inside LaptopFrame, TabletFrame and MobileFrame on the Results page.

type ScreenshotProps = {
  /** One item of `result.images`. Without it, nothing is shown. */
  image?: NonNullable<ActionResult["images"]>[number];
  /** The website link, for the alt text. */
  url: string;
};

export function Screenshot({image, url}: ScreenshotProps) {
  if (!image) return null;

  // "desktop" -> "Desktop"
  const device = image.device[0].toUpperCase() + image.device.slice(1);

  return (
    <img
      src={`data:image/png;base64,${image.imageBase64}`}
      alt={`${device} screenshot of ${url}`}
      className="size-full object-cover object-top"
    />
  );
}
