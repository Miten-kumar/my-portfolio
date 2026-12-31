import Image from "next/image";
import type { Tool } from "@/data/tools";
import { StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

export function ToolTile({ tool }: { tool: Tool }) {
  const Icon = tool.icon;

  return (
    <StaggerItem className="neu-raised group flex flex-col items-center gap-2.5 rounded-2xl px-2 py-4 text-center sm:gap-4 sm:p-6 transition-shadow duration-normal hover:neu-inset">
      <span className="neu-raised-sm flex h-11 w-11 items-center justify-center rounded-xl p-2.5 sm:h-14 sm:w-14 sm:rounded-2xl sm:p-3">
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
      <span className="text-xs font-medium sm:text-sm text-foreground/85">{tool.name}</span>
    </StaggerItem>
  );
}
