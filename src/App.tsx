import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { SiteLayout } from '@/layouts/SiteLayout';
import { useRouter } from '@/lib/router';
import { HomePage } from '@/pages/HomePage';
import { ImprintPage, PrivacyPage } from '@/pages/LegalPages';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectPage } from '@/pages/ProjectPage';

function Routes() {
  const { route } = useRouter();
  switch (route.name) {
    case 'home':
      return <HomePage />;
    case 'project':
      return <ProjectPage slug={route.slug} />;
    case 'imprint':
      return <ImprintPage />;
    case 'privacy':
      return <PrivacyPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SiteLayout>
          <Routes />
        </SiteLayout>
      </MotionConfig>
    </LazyMotion>
  );
}
