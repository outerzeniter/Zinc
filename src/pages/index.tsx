import Head from 'next/head';
import { Benefits } from '@/components/home/Benefits';
import { Circuit } from '@/components/home/Circuit';
import { GameFeatures } from '@/components/home/GameFeatures';
import { HomeHero } from '@/components/home/HomeHero';
import { features } from '@/content/features';
import { SiteShell } from '@/ui';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: `/features/${features[0].slug}/` },
];

export default function HomePage() {
  return (
    <SiteShell
      header={{ brand: 'Zincintic', links: LINKS, current: '/' }}
      footer={{ left: 'Zincintic', right: 'Built with Arwes' }}
    >
      <Head>
        <title>Zincintic: a sci-fi dungeon study game for students</title>
        <meta
          name="description"
          content="How a study game can help high school and college students focus, take breaks and keep a regular study habit."
        />
      </Head>
      <HomeHero />
      <Circuit />
      <GameFeatures />
      <Benefits />
    </SiteShell>
  );
}
