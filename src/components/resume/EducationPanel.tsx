import { Award, GraduationCap } from "lucide-react";
import { about } from "@/data/about";
import { certifications, education } from "@/data/experience";

export function EducationPanel() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-4">
        {about.paragraphs.map((p) => (
          <p key={p} className="text-base">
            {p}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        <div className="neu-raised flex items-start gap-4 rounded-2xl p-6">
          <span className="neu-raised-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary">
            <GraduationCap className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {education.period}
            </p>
            <h4 className="mt-1">{education.degree}</h4>
            <p className="mt-1 text-sm text-foreground/80">{education.institution}</p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">{education.detail}</p>
          </div>
        </div>

        {certifications.map((cert) => (
          <div key={cert.name} className="neu-raised flex items-start gap-4 rounded-2xl p-6">
            <span className="neu-raised-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary">
              <Award className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{cert.period}</p>
              <h4 className="mt-1">{cert.name}</h4>
              <p className="mt-1 text-sm text-foreground/80">{cert.issuer}</p>
            </div>
          </div>
        ))}

        <dl className="neu-inset grid grid-cols-1 gap-4 rounded-2xl p-6 sm:grid-cols-2">
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 text-sm text-foreground/90">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
