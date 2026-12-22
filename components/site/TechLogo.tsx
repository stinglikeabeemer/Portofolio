import { Code2 } from "lucide-react";
import { logoFor } from "@/data/techLogos";

/** Pick a readable mark colour: brand colours that are nearly white fall back to ink. */
function markColor(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.85 ? "#111114" : `#${hex}`;
}

/** Brand logo for a tech stack entry, in a softly tinted square. */
export function TechLogo({ tech, size = "md" }: { tech: string; size?: "sm" | "md" }) {
  const logo = logoFor(tech);
  const box = size === "sm" ? "h-7 w-7 rounded-lg" : "h-9 w-9 rounded-xl";
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-[18px] w-[18px]";

  if (!logo) {
    return (
      <span className={`flex shrink-0 items-center justify-center bg-mist text-muted ${box}`} aria-hidden="true">
        <Code2 className={icon} />
      </span>
    );
  }

  const color = markColor(logo.hex);
  return (
    <span
      className={`flex shrink-0 items-center justify-center ${box}`}
      style={{ backgroundColor: `${color}14` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className={icon} fill={color} role="img">
        <path d={logo.path} />
      </svg>
    </span>
  );
}
