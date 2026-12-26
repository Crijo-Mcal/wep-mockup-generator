import type {ReactNode} from "react";

// Laptop screen, without the keyboard part. Not in the design: it replaces the design's monitor.
// Every size is a percentage, so the frame scales with the width of its parent.
//
// Shape, in the pixels of the desktop screenshot (lib/playwright.ts):
//   screen 1495x805: 87 of browser bar (as in Chrome) + 718 of website
//   panel  1535x853: the screen plus a black bezel of 20 (28 on top)
//   lid    1545x863: the panel plus a dark edge of 5, with the same thin line as MobileFrame
// If the desktop screenshot size changes, change these too.

type LaptopFrameProps = {
  /** The website link. Only its domain is shown in the browser bar. */
  url?: string;
  /** What the screen shows. Without it, a drawn stand-in page is shown. */
  children?: ReactNode;
};

export function LaptopFrame({url = "your-site.com", children}: LaptopFrameProps) {
  return (
    <div className="relative aspect-[1545/863]">
      {/* Lid: the dark edge around the panel */}
      <div className="absolute inset-0 rounded-[2.2%/3.94%] bg-[#0b0b0d] shadow-[0_0_0_1px_#43474e,0_4px_6px_-2px_rgba(0,0,0,.5),0_16px_24px_-8px_rgba(0,0,0,.75)]">
        {/* Panel: the black bezel */}
        <div className="absolute inset-x-[.32%] inset-y-[.58%] rounded-[1.95%/3.5%] bg-[#0b0b0d]">
          {/* Camera */}
          <div
            aria-hidden="true"
            className="absolute top-[1.2%] left-1/2 aspect-square w-[.52%] -translate-x-1/2 rounded-full bg-[#2f3a4a]"
          />
          {/* The screen: the panel minus its bezel */}
          <div className="absolute inset-x-[1.3%] top-[3.28%] bottom-[2.34%] overflow-hidden rounded-[.54%/1%] bg-[#22252b]">
            <BrowserBar url={url} />
            {/* The website: everything below the browser bar (87 / 805) */}
            <div className="absolute inset-x-0 top-[10.81%] bottom-0 overflow-hidden">
              {children ?? <div className="screen-placeholder size-full" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserBar({url}: {url: string}) {
  // SVG text does not shorten itself, so long domains are cut here
  const domain = url.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  const tab = domain.length > 22 ? `${domain.slice(0, 21)}…` : domain;
  const address = domain.length > 70 ? `${domain.slice(0, 69)}…` : domain;

  return (
    <svg
      viewBox="0 0 1495 87"
      aria-hidden="true"
      className="absolute inset-x-0 top-0 w-full"
      fill="#f2f3f4"
    >
      {/* Tab strip: three dots and one open tab */}
      <rect width="1495" height="40" fill="#15171b" />
      <g fill="#4a515b">
        <circle cx="26" cy="21" r="6" />
        <circle cx="46" cy="21" r="6" />
        <circle cx="66" cy="21" r="6" />
      </g>
      <path d="M92 40V16a8 8 0 0 1 8-8h224a8 8 0 0 1 8 8v24z" fill="#22252b" />
      <text x="108" y="29" fontSize="14">
        {tab}
      </text>

      {/* Toolbar: back, forward, reload, address, more */}
      <g
        fill="none"
        stroke="#9aa1ab"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m29 57-6 6 6 6M23 63h14" />
        <path d="m67 57 6 6-6 6M73 63H59" opacity=".5" />
        <path d="M109 63a6.5 6.5 0 1 1-6.5-6.5h3M103 53l3.5 3.5-3.5 3.5" />
      </g>
      <rect x="130" y="47" width="1315" height="32" rx="16" fill="#101216" />
      <text x="148" y="68" fontSize="15">
        {address}
      </text>
      <g fill="#9aa1ab">
        <circle cx="1470" cy="57" r="2" />
        <circle cx="1470" cy="63" r="2" />
        <circle cx="1470" cy="69" r="2" />
      </g>
    </svg>
  );
}
