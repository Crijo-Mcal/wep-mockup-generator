import type {ReactNode} from "react";

// Browser window frame (design README section 7, values from device-mockups.css .dv-b).
// Every size is a percentage, so the frame scales with the width of its parent.

type BrowserFrameProps = {
  /** What the screen shows. Without it, a drawn stand-in page is shown. */
  children?: ReactNode;
};

export function BrowserFrame({children}: BrowserFrameProps) {
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-[1.6%/2.5%] bg-[#22252b] shadow-[0_0_0_1px_rgba(255,255,255,.14),0_28px_56px_-20px_rgba(0,0,0,.6)]">
      {/* Top bar: three dots and an empty address pill */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 flex h-[9%] items-center px-[2%]"
      >
        <div className="flex w-[7%] justify-between">
          <span className="aspect-square w-[24%] rounded-full bg-[#4a515b]" />
          <span className="aspect-square w-[24%] rounded-full bg-[#4a515b]" />
          <span className="aspect-square w-[24%] rounded-full bg-[#4a515b]" />
        </div>
        <div className="absolute top-1/2 left-1/2 h-[54%] w-[36%] -translate-1/2 rounded-full bg-[#101216]" />
      </div>

      {/* The screen: everything below the bar */}
      <div className="absolute inset-x-0 top-[9%] bottom-0 overflow-hidden">
        {children ?? <div className="screen-placeholder size-full" />}
      </div>
    </div>
  );
}
