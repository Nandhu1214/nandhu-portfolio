import { Box, Layers, Sparkles, SquarePlay, Lightbulb } from "lucide-react";

const map = { box: Box, layers: Layers, sparkles: Sparkles, play: SquarePlay, lightbulb: Lightbulb };

export default function Icon({ name, className = "size-5", strokeWidth = 1.5 }) {
  const C = map[name] || Box;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
