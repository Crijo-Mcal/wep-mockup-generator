import type {ReactNode} from "react";

// Tablet frame, changed from the design to look like Safari on an 11-inch iPad.
// Every size is a percentage, so the frame scales with the width of its parent.
//
// Shape, in the pixels of the tablet screenshot (lib/playwright.ts):
//   screen 768x1098: 74 of bars (status bar 24 + Safari 50) + 1024 of website
//   panel  828x1158: the screen plus a black bezel of 30
//   body   836x1166: the panel plus a dark edge of 4, with the same thin line as MobileFrame
// If the tablet screenshot size changes, change these too.

type TabletFrameProps = {
  /** The website link. Only its domain is shown in the Safari bar. */
  url?: string;
  /** What the screen shows. Without it, a drawn stand-in page is shown. */
  children?: ReactNode;
};

export function TabletFrame({url = "your-site.com", children}: TabletFrameProps) {
  return (
    <div className="relative aspect-[836/1166] rounded-[6.7%/4.8%] bg-[#0b0b0d] shadow-[0_0_0_1px_#43474e,0_4px_6px_-2px_rgba(0,0,0,.5),0_12px_18px_-6px_rgba(0,0,0,.75)]">
      {/* Panel: the black bezel */}
      <div className="absolute inset-x-[.48%] inset-y-[.34%] rounded-[6.28%/4.49%] bg-[#0b0b0d]">
        {/* Camera */}
        <div
          aria-hidden="true"
          className="absolute top-[.9%] left-1/2 aspect-square w-[1.09%] -translate-x-1/2 rounded-full bg-[#2f3a4a]"
        />
        {/* The screen: the panel minus its bezel */}
        <div className="absolute inset-x-[3.62%] inset-y-[2.59%] overflow-hidden rounded-[2.86%/2%] bg-[#0e0e0e]">
          <TopBar url={url} />
          {/* The website: everything below the bars (74 / 1098) */}
          <div className="absolute inset-x-0 top-[6.74%] bottom-0 overflow-hidden">
            {children ?? <div className="screen-placeholder-mobile size-full" />}
          </div>
        </div>
      </div>
    </div>
  );
}

function TopBar({url}: {url: string}) {
  // SVG text does not shorten itself, so long domains are cut here
  const domain = url.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  const address = domain.length > 32 ? `${domain.slice(0, 31)}…` : domain;

  return (
    <svg
      viewBox="0 0 768 74"
      aria-hidden="true"
      className="absolute inset-x-0 top-0 w-full"
      fill="#ffffff"
    >
      <rect width="768" height="74" fill="#1a1b1e" />

      {/* Status bar: time, Wi-Fi, battery */}
      <text x="22" y="18" fontSize="13" fontWeight="600">
        9:41
      </text>
      <g fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round">
        <path d="M697 11a9 9 0 0 1 12 0" />
        <path d="M699.7 14a5.2 5.2 0 0 1 6.6 0" />
      </g>
      <circle cx="703" cy="16.6" r="1.3" />
      <rect
        x="719"
        y="8"
        width="21"
        height="10"
        rx="3"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".5"
      />
      <rect x="720.7" y="9.7" width="17.6" height="6.6" rx="1.6" />
      <rect x="741.3" y="11.3" width="1.6" height="3.4" rx=".8" opacity=".5" />

      {/* Address */}
      <rect x="204" y="30" width="360" height="34" rx="11" fill="#2c2e33" />
      <text x="384" y="52" textAnchor="middle" fontSize="15">
        {address}
      </text>

      <g
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Reload, inside the address field */}
        <path d="M550 47.5a6 6 0 1 1-6-6h2M543.5 38.5l3 3-3 3" />

        {/* Left: sidebar, back, forward */}
        <rect x="24" y="39" width="21" height="16" rx="3.5" />
        <path d="M31.5 39v16" />
        <path d="m81 39.5-7.5 7.5 7.5 7.5" />
        <path d="m116 39.5 7.5 7.5-7.5 7.5" opacity=".4" />

        {/* Right: share, new tab, all tabs */}
        <path d="M640.5 44h-3.5v13h15V44h-3.5M644.5 51V36.5M640.5 40l4-4 4 4" />
        <path d="M690 39v16M682 47h16" />
        <rect x="727" y="43" width="13" height="13" rx="2.5" />
        <path d="M731.5 39h10a2.5 2.5 0 0 1 2.5 2.5v10" />
      </g>
    </svg>
  );
}
