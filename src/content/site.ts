import { features } from './features';

const featuresHref = `/features/${features[0].slug}/`;

/** The header's links, the same on every page. */
export const siteLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: featuresHref },
  { label: 'Roadmap', href: '/roadmap/' },
];

export { featuresHref };

/** The version of the game that the download buttons get. Change it after publishing a new release. */
export const version = '1.3';

const release = `https://github.com/outerzeniter/Zincintic/releases/download/v${version}`;

export const downloads = {
  android: `${release}/Zincintic.Version.${version}.apk`,
  windows: `${release}/Zincintic.Timer.Version.${version}.exe`,
};
