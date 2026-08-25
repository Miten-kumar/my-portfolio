import { experience } from "@/data/experience";
import { ExperienceItem } from "@/components/experience/ExperienceItem";

export function ExperiencePanel() {
  return (
    <div className="flex flex-col">
      {experience.map((entry) => (
        <ExperienceItem key={`${entry.company}-${entry.period}`} entry={entry} />
      ))}
    </div>
  );
}
