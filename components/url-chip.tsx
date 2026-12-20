import {GlobeIcon} from "@/components/icons";

// URL chip (design README section 5): shows the link being worked on.
// Long links are cut with an ellipsis instead of breaking the layout.

type UrlChipProps = {
  url: string;
  className?: string;
};

export function UrlChip({url, className = ""}: UrlChipProps) {
  return (
    <p
      className={`inline-flex h-8 max-w-full items-center gap-2 rounded-full border border-line px-3.5 font-mono text-xs text-fg ${className}`}
    >
      <GlobeIcon size={16} className="flex-none text-muted" />
      <span className="truncate">{url}</span>
    </p>
  );
}
