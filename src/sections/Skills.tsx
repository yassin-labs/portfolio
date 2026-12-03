import { Cloud, Code2, Sparkles, Wrench } from 'lucide-react';
import type { ComponentType } from 'react';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { skillGroups } from '@/data/skills';
import type { SkillGroup } from '@/data/types';
import { useI18n } from '@/i18n';

const icons: Record<
  SkillGroup['icon'],
  ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  sparkles: Sparkles,
  code: Code2,
  cloud: Cloud,
  wrench: Wrench,
};

export function Skills() {
  const { t, l } = useI18n();
  return (
    <Section id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title} intro={t.skills.intro}>
      <ul className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon];
          const headingId = `skills-${group.id}`;
          return (
            <li key={group.id}>
              <Reveal delay={(index % 2) * 0.08} className="h-full">
                <article aria-labelledby={headingId} className="card h-full p-6">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-xl border border-line-strong bg-surface-2"
                    >
                      <Icon className="size-[1.1rem] text-accent" aria-hidden={true} />
                    </div>
                    <h3 id={headingId} className="text-lg font-semibold tracking-tight">
                      {l(group.title)}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-muted">{l(group.description)}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {l(group.items).map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
