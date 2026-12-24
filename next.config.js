/** @type {import('next').NextConfig} */
const nextConfig = {
  // SEO: Remove trailing slashes for canonical URLs (site.com/blog not site.com/blog/)
  trailingSlash: false,
  // DigiCoup subdomain: digicoupbd.neazmdmorshed.com serves the static page in public/digicoup
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/services', has: [{ type: 'host', value: 'digicoupbd.neazmdmorshed.com' }], destination: '/digicoup/services.html' },
        { source: '/our-team', has: [{ type: 'host', value: 'digicoupbd.neazmdmorshed.com' }], destination: '/digicoup/our-team.html' },
        { source: '/contact', has: [{ type: 'host', value: 'digicoupbd.neazmdmorshed.com' }], destination: '/digicoup/contact.html' },
        {
          // every other path on the subdomain (except the page's own assets) shows the home page
          source: '/:path((?!digicoup/).*)',
          has: [{ type: 'host', value: 'digicoupbd.neazmdmorshed.com' }],
          destination: '/digicoup/index.html',
        },
      ],
    };
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/**',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'scontent-*.fbcdn.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'scontent-*.cdninstagram.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.instagram.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'scontent.cdninstagram.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lookaside.facebook.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'graph.facebook.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.tiktokcdn.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
    // WebP only: AVIF is slower to encode on the first request of every size,
    // which is what made new image sizes take many seconds to appear.
    formats: ['image/webp'],
    // Fewer size buckets = fewer distinct variants to generate and cache.
    deviceSizes: [384, 640, 828, 1080, 1280],
    imageSizes: [32, 64, 128, 256],
    // Keep optimised images cached for 31 days. Supabase serves originals with
    // max-age=3600, so without this every image was re-processed each hour,
    // which is slow for visitors and burns through Vercel's image quota
    // (once the quota runs out, images stop loading).
    minimumCacheTTL: 2678400,
  },
};

module.exports = nextConfig;
