import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ContentSection } from "./ContentSection";

export interface PolicySection {
  id: string;
  title: string;
  icon?: LucideIcon;
  body: ReactNode;
}

export function PolicySections({ sections, numbered = false }: { sections: PolicySection[]; numbered?: boolean }) {
  return (
    <div className="space-y-5">
      {sections.map((section, index) => (
        <ContentSection key={section.id} id={section.id} title={section.title} icon={section.icon} number={numbered ? index + 1 : undefined}>
          {section.body}
        </ContentSection>
      ))}
    </div>
  );
}
