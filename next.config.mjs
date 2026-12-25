/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site: `next build` writes plain HTML/CSS/JS to ./out.
  output: 'export',
  trailingSlash: true,
  // Folder the site is served from, such as "/Zinc" on GitHub Pages. Empty at a
  // domain root. The publish workflow sets it.
  basePath: process.env.BASE_PATH ?? '',
  // Arwes does not work with React strict mode.
  reactStrictMode: false,
  poweredByHeader: false,
};

export default nextConfig;
