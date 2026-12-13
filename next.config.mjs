const moved = (source, destination) => ({ source, destination, statusCode: 301 });

// `npm run build` uses webpack: Turbopack's CSS worker needs a local network port, which Hostinger's build sandbox blocks
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },

  async redirects() {
    return [
      // Old URLs from the previous sites
      moved('/servicespage', '/services'),
      moved('/testimonial', '/testimonials'),
      moved('/team', '/about'),
      moved('/index.html', '/'),
      moved('/:path*.html', '/:path*'),
    ];
  },

  async headers() {
    return [
      // Pages are always revalidated, so a new deployment shows at once and never points at removed script files
      {
        source: '/((?!_next/|api/).*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
      {
        source: '/:path*.(webp|png)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
    ];
  },
};

export default nextConfig;
