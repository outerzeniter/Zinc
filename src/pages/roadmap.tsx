import Head from 'next/head';
import { Roadmap } from '@/components/roadmap/Roadmap';
import { releases } from '@/content/roadmap';
import { siteLinks } from '@/content/site';
import { GlowHeading, SiteShell } from '@/ui';

export default function RoadmapPage() {
  return (
    <SiteShell
      header={{ brand: 'Zincintic', links: siteLinks, current: '/roadmap/' }}
      footer={{ left: 'Zincintic' }}
    >
      <Head>
        <title>Roadmap | Zincintic</title>
        <meta
          name="description"
          content="The planned releases for Zincintic. Each one adds a new Circuit and new items to collect."
        />
      </Head>
      <GlowHeading>Roadmap</GlowHeading>
      <p style={{ maxWidth: '42rem' }}>
        The game is still being planned. This is the order we have in mind: each release adds a Circuit
        with its own layout, and the items you can find there. There are no dates yet, and details may
        change.
      </p>
      <Roadmap releases={releases} />
    </SiteShell>
  );
}
