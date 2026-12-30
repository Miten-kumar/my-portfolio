import Image from "next/image";
import type { Tool } from "@/data/tools";
import { StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

export function ToolTile({ tool }: { tool: Tool }) {
  const Icon = tool.icon;

  return (
    <StaggerItem className="neu-raised group flex flex-col items-center gap-4 rounded-2xl p-6 text-center transition-shadow duration-normal hover:neu-inset">
      <span className="neu-raised-sm flex h-14 w-14 items-center justify-center rounded-2xl p-3">
        {Icon ? (
          <Icon className="h-full w-full text-primary" aria-hidden />
        ) : (
          <Image
            src={tool.logo}
            alt=""
            width={32}
            height={32}
            // The hue rotation keeps brand colours (AWS orange) while black turns white.
            className={cn("h-full w-full object-contain", tool.invertOnDark && "dark:hue-rotate-180 dark:invert")}
          />
        )}
      </span>
      <span className="text-sm font-medium text-foreground/85">{tool.name}</span>
    </StaggerItem>
  );
}
