import { skillCategories } from "@/data/skills";

export function SkillsPanel() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {skillCategories.map((category) => (
        <div key={category.title} className="neu-inset rounded-2xl p-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Skills</p>
          <h3 className="mb-4 mt-1 text-lg sm:text-lg">{category.title}</h3>
          <ul className="flex flex-wrap gap-2">
            {category.items.map((item) => (
              <li key={item} className="neu-raised-sm rounded-full px-3 py-1.5 text-xs text-foreground/80">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
