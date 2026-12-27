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
          content="The four Circuits of the first release of Zincintic, and what is planned after it."
        />
      </Head>
      <GlowHeading>Roadmap</GlowHeading>
      <p style={{ maxWidth: '42rem' }}>
        The first release will have four Circuits, each with its own layout, bosses and items. They are
        already in our test version. After that comes
        a Circuit to play with friends, and a version for iPhone. There are no dates for those yet, and
        details may change.
      </p>
      <Roadmap releases={releases} />
    </SiteShell>
  );
}
