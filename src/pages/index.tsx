import { HomeHero } from '@/components/home/HomeHero';
import { SiteShell } from '@/ui';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Style guide', href: '/style-guide/' },
];

export default function HomePage() {
  return (
    <SiteShell
      header={{ brand: 'Zinc', links: LINKS, current: '/' }}
      footer={{ left: 'Zinc', right: 'Built with Arwes' }}
    >
      <HomeHero />
    </SiteShell>
  );
}
