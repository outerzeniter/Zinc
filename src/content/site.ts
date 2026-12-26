import { features } from './features';

const featuresHref = `/features/${features[0].slug}/`;

/** The header's links, the same on every page. */
export const siteLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: featuresHref },
  { label: 'Roadmap', href: '/roadmap/' },
];

export { featuresHref };
