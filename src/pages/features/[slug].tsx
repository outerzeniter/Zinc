import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import { FeaturePage } from '@/components/features/FeaturePage';
import { features, type Feature } from '@/content/features';
import { featuresHref, siteLinks } from '@/content/site';
import { SiteShell } from '@/ui';

interface Props {
  feature: Feature;
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: features.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const feature = features.find(({ slug }) => slug === params?.slug);
  return feature ? { props: { feature } } : { notFound: true };
};

export default function FeatureRoute({ feature }: Props) {
  return (
    <>
      <Head>
        <title>{`${feature.title} | Zincintic`}</title>
        <meta name="description" content={feature.intro} />
      </Head>
      <SiteShell
        header={{
          brand: 'Zincintic',
          links: siteLinks,
          current: featuresHref,
        }}
        footer={{ left: 'Zincintic' }}
      >
        {/* The key restarts the entrance animations when switching features. */}
        <FeaturePage key={feature.slug} feature={feature} features={features} />
      </SiteShell>
    </>
  );
}
