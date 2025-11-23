import { BadgeCheck } from "lucide-react";

export function HeroHighlight() {
  return (
    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium shadow-md">
      <BadgeCheck size={18} className="text-green-300" />
      <span>Celebrating 15 Years of Trust (Since 2010)</span>
    </div>
  );
}
