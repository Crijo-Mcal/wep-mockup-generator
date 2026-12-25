import type {ReactNode} from "react";

// Mobile (phone) frame (design README section 7, values from device-mockups.css .dv-p).
// Every size is a percentage, so the frame scales with the width of its parent.

type MobileFrameProps = {
  /** What the screen shows. Without it, a drawn stand-in page is shown. */
  children?: ReactNode;
};

export function MobileFrame({children}: MobileFrameProps) {
  return (
    <div className="relative aspect-[9/19.5] rounded-[14%/6.5%] bg-[#0b0b0d] shadow-[0_0_0_1px_rgba(255,255,255,.16),0_24px_48px_-18px_rgba(0,0,0,.6)]">
      {/* The screen: the frame minus its bezel */}
      <div className="absolute inset-x-[4.4%] inset-y-[1.9%] overflow-hidden rounded-[10%/4.6%]">
        {children ?? <div className="screen-placeholder-mobile size-full" />}
      </div>

      {/* Small pill at the top, drawn over the screen */}
      <div
        aria-hidden="true"
        className="absolute top-[2.8%] left-1/2 h-[1.7%] w-[26%] -translate-x-1/2 rounded-full bg-[#0b0b0d]"
      />
    </div>
  );
}
