import { Clapperboard, Megaphone, Palette, PenLine } from "lucide-react";
import type { RoleIcon as Icon } from "@/content/careers";

const icons = { video: Clapperboard, design: Palette, social: Megaphone, copy: PenLine } as const;

export function RoleIcon({ icon, size = 20, className }: { icon: Icon; size?: number; className?: string }) {
  const C = icons[icon];
  return <C size={size} className={className} />;
}
