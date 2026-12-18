/** @type {import('next').NextConfig} */
const nextConfig = {
  // Import `*.svg` files as React components (SVGR).
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
