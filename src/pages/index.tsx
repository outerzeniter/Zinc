import Head from 'next/head';
import { Benefits } from '@/components/home/Benefits';
import { Circuit } from '@/components/home/Circuit';
import { GameFeatures } from '@/components/home/GameFeatures';
import { GameShots } from '@/components/home/GameShots';
import { HomeHero } from '@/components/home/HomeHero';
import { siteLinks } from '@/content/site';
import { SiteShell } from '@/ui';

export default function HomePage() {
  return (
    <SiteShell
      header={{ brand: 'Zincintic', links: siteLinks, current: '/' }}
      footer={{ left: 'Zincintic', right: 'Built with Arwes' }}
    >
      <Head>
        <title>Zincintic: a sci-fi dungeon study game for students</title>
        <meta
          name="description"
          content="Study to charge a locked door, win a short card fight behind it and upgrade your gear. In the making for Android, with a timer for Windows."
        />
      </Head>
      <HomeHero />
      <Circuit />
      <GameShots />
      <GameFeatures />
      <Benefits />
    </SiteShell>
  );
}
