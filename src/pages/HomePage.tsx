import { useI18n } from '@/i18n';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Credentials } from '@/sections/Credentials';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';

export function HomePage() {
  const { t, lang } = useI18n();
  useDocumentMeta(t.meta.siteTitle, t.meta.siteDescription, lang);
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <Credentials />
      <About />
      <Contact />
    </>
  );
}
