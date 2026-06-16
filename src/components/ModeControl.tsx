import { Car, Plane, Sparkles, TrainFront } from "lucide-react";
import type { TravelMode } from "../lib/travelModel";

const modes: {
  id: TravelMode;
  label: string;
  icon: typeof Sparkles;
}[] = [
  { id: "best", label: "Best", icon: Sparkles },
  { id: "drive", label: "Drive", icon: Car },
  { id: "rail", label: "Rail", icon: TrainFront },
  { id: "air", label: "Air", icon: Plane },
];

type ModeControlProps = {
  mode: TravelMode;
  onModeChange: (mode: TravelMode) => void;
};

export function ModeControl({ mode, onModeChange }: ModeControlProps) {
  return (
    <section className="mode-panel" aria-labelledby="mode-control-label">
      <h2 id="mode-control-label">Mode</h2>
      <div className="segmented-control">
        {modes.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={mode === item.id ? "is-active" : ""}
              onClick={() => onModeChange(item.id)}
              aria-pressed={mode === item.id}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
