import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { useI18n } from '@/i18n';

export function About() {
  const { t } = useI18n();
  return (
    <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <ul className="space-y-4">
          {t.about.principles.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 0.08}>
                <div className="card p-5">
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
