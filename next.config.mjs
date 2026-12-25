/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site: `next build` writes plain HTML/CSS/JS to ./out.
  output: 'export',
  trailingSlash: true,
  // Arwes does not work with React strict mode.
  reactStrictMode: false,
  poweredByHeader: false,
};

export default nextConfig;
