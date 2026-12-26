import type {ReactNode} from "react";

// Mobile (phone) frame (design README section 7, changed to look like Safari on an
// iPhone 14 Pro Max). Every size is a percentage, so the frame scales with its parent.
//
// Shape: the screen is 430x932, plus a bezel of 19 on every side: 468x970.
//   59  status bar at the top (time, Dynamic Island, signal, Wi-Fi, battery)
//   777 the website, so the mobile screenshot fits best at 430x777 (lib/playwright.ts)
//   96  Safari buttons, on the same dark color, so they never cover the website
// Both bars are SVGs 430 wide, so their text and icons scale with the frame too.

type MobileFrameProps = {
  /** The website link. Only its domain is shown in the Safari bar. */
  url?: string;
  /** What the screen shows. Without it, a drawn stand-in page is shown. */
  children?: ReactNode;
};

export function MobileFrame({url = "your-site.com", children}: MobileFrameProps) {
  return (
    <div className="relative aspect-[468/970] rounded-[15.81%/7.63%] bg-[#0b0b0d] shadow-[0_0_0_1px_#43474e,0_4px_6px_-2px_rgba(0,0,0,.5),0_12px_18px_-6px_rgba(0,0,0,.75)]">
      {/* The screen: the frame minus its bezel */}
      <div className="absolute inset-x-[4.06%] inset-y-[1.96%] overflow-hidden rounded-[12.79%/5.9%] bg-[#0e0e0e]">
        <StatusBar />
        {/* The website: between the two bars (59 / 932 and 96 / 932) */}
        <div className="absolute inset-x-0 top-[6.33%] bottom-[10.3%] overflow-hidden">
          {children ?? <div className="screen-placeholder-mobile size-full" />}
        </div>
        <SafariBar url={url} />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <svg
      viewBox="0 0 430 59"
      aria-hidden="true"
      className="absolute inset-x-0 top-0 w-full"
      fill="#ffffff"
    >
      <text x="63" y="38.5" textAnchor="middle" fontSize="18" fontWeight="600">
        9:41
      </text>

      {/* Dynamic Island */}
      <rect
        x="152.5"
        y="13.5"
        width="125"
        height="37"
        rx="18.5"
        fill="#000000"
        stroke="#1f1f1f"
      />

      {/* Signal */}
      <rect x="322" y="33.5" width="3.5" height="5" rx="1" />
      <rect x="327.5" y="31" width="3.5" height="7.5" rx="1" />
      <rect x="333" y="28.5" width="3.5" height="10" rx="1" />
      <rect x="338.5" y="25.5" width="3.5" height="13" rx="1" />

      {/* Wi-Fi */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M349 30a12 12 0 0 1 16 0" />
        <path d="M352.5 33.8a7 7 0 0 1 9 0" />
      </g>
      <circle cx="357" cy="37.1" r="1.6" />

      {/* Battery */}
      <rect
        x="372"
        y="26"
        width="24"
        height="12"
        rx="3.5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".5"
      />
      <rect x="374" y="28" width="20" height="8" rx="2" />
      <rect x="397.5" y="30" width="1.8" height="4" rx=".9" opacity=".5" />
    </svg>
  );
}

function SafariBar({url}: {url: string}) {
  // Like Safari: only the domain, without https://, www. and the rest of the path.
  // SVG text does not shorten itself, so long domains are cut here.
  const domain = url.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  const address = domain.length > 18 ? `${domain.slice(0, 17)}…` : domain;

  return (
    <svg
      viewBox="0 0 430 92"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 w-full"
      fill="none"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* The three buttons: dark, with a thin light edge */}
      <g fill="#141414" strokeOpacity=".16" strokeWidth="1">
        <circle cx="63.5" cy="28" r="26" />
        <rect x="99" y="2" width="232" height="52" rx="26" />
        <circle cx="366.5" cy="28" r="26" />
      </g>

      {/* Back */}
      <path d="m67 19-9.5 9 9.5 9" />

      {/* Page menu */}
      <rect x="117" y="19.5" width="15.5" height="9" rx="2.5" />
      <path d="M117 33h15.5M117 37.5h9.5" />

      {/* Address */}
      <text
        x="215"
        y="34.5"
        textAnchor="middle"
        fontSize="18"
        fill="#ffffff"
        stroke="none"
      >
        {address}
      </text>

      {/* Reload */}
      <path d="M314.5 28.5a7.5 7.5 0 1 1-7.5-7.5h2.5M306.5 17.5l3.5 3.5-3.5 3.5" />

      {/* More */}
      <g fill="#ffffff" stroke="none">
        <circle cx="358" cy="28" r="2.3" />
        <circle cx="366.5" cy="28" r="2.3" />
        <circle cx="375" cy="28" r="2.3" />
      </g>
    </svg>
  );
}
