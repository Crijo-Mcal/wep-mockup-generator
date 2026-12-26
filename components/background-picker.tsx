import {backgrounds, type BackgroundName} from "@/components/stage";

// The background options under the link on the Results screen.
// One choice for all templates. Not in the design, which has an on/off switch.
//
// This is a presentation component only: `selected` decides which option looks
// chosen, and it has no state of its own.

type BackgroundPickerProps = {
  selected: BackgroundName;
  onSelect: (value: BackgroundName) => void;
};

// Every name in the list in stage.tsx becomes one option here
const names = Object.keys(backgrounds) as BackgroundName[];

export function BackgroundPicker({selected, onSelect}: BackgroundPickerProps) {
  return (
    <div className="flex flex-col gap-2">
      <div
        role="group"
        aria-label="Background"
        className="flex flex-wrap gap-2"
      >
        {names.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === selected}
            onClick={() => onSelect(name)}
            className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-line-strong bg-surface px-3.5 text-base font-medium text-muted capitalize hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:text-fg"
          >
            {/* A small sample of the background */}
            <span
              aria-hidden="true"
              className="size-5 rounded-full border border-line-strong"
              style={{background: backgrounds[name]}}
            />
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
