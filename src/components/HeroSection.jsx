"use client";

import { HeroHighlight } from "./hero/HeroHighlight";
import { HeroHeading } from "./hero/HeroHeading";
import { HeroActions } from "./hero/HeroActions";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[120vh] w-full bg-cover bg-center text-white flex items-center"
      style={{
        backgroundImage: `url('/professional-indian-insurance-agent-meeting-happy-.jpg')`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-950/40 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6 space-y-6">
        <HeroHighlight />
        <HeroHeading />
        <HeroActions />
      </div>
    </section>
  );
}
