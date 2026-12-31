import { ArrowRight } from "lucide-react";
import type { Feature } from "@/data/features";
import { StaggerItem } from "@/components/motion/Stagger";

export function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;

  return (
    <StaggerItem className="h-full">
      <div tabIndex={0} className="rn-service neu-raised flex h-full flex-col rounded-2xl p-6">
        <div className="rn-service-inner flex h-full flex-col gap-3 sm:gap-5">
          <Icon className="rn-service-icon h-9 w-9 text-primary" aria-hidden />
          <h3 className="rn-service-title text-lg sm:text-lg">{feature.title}</h3>
          <p className="rn-service-desc">{feature.description}</p>

          <span className="rn-service-readmore mt-auto hidden w-fit sm:inline-flex">
            <ArrowRight className="h-5 w-5" aria-hidden />
          </span>
        </div>
      </div>
    </StaggerItem>
  );
}
