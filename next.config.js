/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_URL: process.env.NODE_ENV === 'production' 
      ? 'https://api.adi-phone.co.il' 
      : 'http://localhost:8000',
    // Netlify sets CONTEXT=production | deploy-preview | branch-deploy | dev.
    NEXT_PUBLIC_NETLIFY_CONTEXT: process.env.CONTEXT || process.env.NEXT_PUBLIC_NETLIFY_CONTEXT || '',
  },
  images: {
    // Delivery is handled by lib/imageLoader.ts (Cloudinary f_auto/q_auto/c_limit
    // and Unsplash auto=format). The default optimizer is off so Netlify does not
    // need sharp, and originals are no longer shipped at full size.
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'topwebstack.co.il',
      },
      {
        protocol: 'https',
        hostname: 'adi-phone.co.il',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      }
    ],
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['react-icons/fa', 'react-icons/si', 'framer-motion'],
    outputFileTracingIncludes: {
      '/faq': ['./data/faq/**/*'],
      '/faq/[topic]': ['./data/faq/**/*'],
    },
  },
  compiler: {
    styledComponents: true,
    // Production builds ship no console.log/info/warn/debug (browser or server).
    // console.error stays so real failures still reach the Netlify function logs.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
  reactStrictMode: true,
  distDir: '.next',
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  staticPageGenerationTimeout: 120,
  // Cache policy is path-scoped on purpose. A /:path* rule would also match
  // /netlify-prerender-function and can re-attach year-long CDN cache to the
  // shared bot rewrite (the PR #70 failure). Homepage HTML may use durable
  // Edge TTL; OG images stay immutable; the prerender path stays short-lived
  // and varies on `url`.
  async headers() {
    const ogImageCache = [
      { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      { key: 'Netlify-CDN-Cache-Control', value: 'public, max-age=31536000, immutable, durable' },
      { key: 'Netlify-Vary', value: 'query' },
    ];
    // netlify.toml [[headers]] already sets these on static files. Next.js
    // HTML from @netlify/plugin-nextjs does not inherit that block, so the
    // same security values are applied here (no cache keys — do not widen TTL).
    const documentSecurity = [
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
      {
        key: 'Content-Security-Policy-Report-Only',
        value:
          "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://www.gstatic.com https://connect.facebook.net https://analytics.ahrefs.com https://tag.netlify.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.googletagmanager.com https://www.gstatic.com; img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://www.google.com https://www.google.co.il https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.facebook.com https://connect.facebook.net https://*.facebook.com https://res.cloudinary.com https://images.unsplash.com https://analytics.ahrefs.com https://seo-agent-tools.netlify.app https://app.netlify.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://www.facebook.com https://connect.facebook.net https://graph.facebook.com https://*.facebook.com https://analytics.ahrefs.com https://res.cloudinary.com https://images.unsplash.com https://*.netlify.app https://*.netlify.com https://app.netlify.com https://tag.netlify.com https://topwebstack.co.il https://www.topwebstack.co.il https://adi-phone.co.il https://www.adi-phone.co.il https://seo.adi-phone.co.il https://leads.adi-phone.co.il https://wa.me https://api.whatsapp.com; frame-src 'self' https://www.googletagmanager.com https://www.google.com https://maps.google.com https://www.google.com/maps https://td.doubleclick.net https://rd.doubleclick.net https://www.facebook.com https://bid.g.doubleclick.net https://app.netlify.com https://tag.netlify.com; worker-src 'self' blob:; media-src 'self' https://res.cloudinary.com blob:; object-src 'none'; base-uri 'self'; form-action 'self' https://www.facebook.com https://wa.me; frame-ancestors 'none'",
      },
    ];
    return [
      {
        source: '/:path*',
        headers: documentSecurity,
      },
      {
        source: '/',
        headers: [
          { key: 'Netlify-CDN-Cache-Control', value: 'public, durable, s-maxage=31536000, stale-while-revalidate=31536000' },
          ...documentSecurity,
        ],
      },
      {
        source: '/brand/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000' },
          { key: 'Netlify-CDN-Cache-Control', value: 'public, max-age=31536000, durable' },
        ],
      },
      {
        source: '/opengraph-image',
        headers: ogImageCache,
      },
      {
        source: '/:path+/opengraph-image',
        headers: ogImageCache,
      },
      {
        source: '/netlify-prerender-function',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Netlify-CDN-Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Netlify-Vary', value: 'query=url' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Retired noindex tag archive (Google query "בנייה וקידום אתרים") → homepage.
      // Raw Hebrew and percent-encoded paths both 301 once to `/` (no hyphen hop).
      {
        source: '/blog/tag/בנייה-וקידום-אתרים-מקצועיים',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/blog/tag/%D7%91%D7%A0%D7%99%D7%99%D7%94-%D7%95%D7%A7%D7%99%D7%93%D7%95%D7%9D-%D7%90%D7%AA%D7%A8%D7%99%D7%9D-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%99%D7%9D',
        destination: '/',
        statusCode: 301,
      },
      // Duplicate / thin service stubs → primary service URLs (fixes cannibalization + orphans)
      {
        source: '/services/organic-seo',
        destination: '/services/seo',
        permanent: true,
      },
      {
        source: '/services/paid-promotion',
        destination: '/services/ppc',
        permanent: true,
      },
      {
        source: '/services/app-development',
        destination: '/services/mobile-apps',
        permanent: true,
      },
      {
        source: '/services/software',
        destination: '/services/software-development',
        permanent: true,
      },
      {
        source: '/services/website-tadmit',
        destination: '/services/web-development',
        permanent: true,
      },
      {
        source: '/services/website-tadmit/',
        destination: '/services/web-development',
        permanent: true,
      },
      // Near-duplicate PPC blog posts → keep the stronger guide
      {
        source: '/blog/nyhvl-kmpyynym-mmvmnym',
        destination: '/blog/nyhvl-kmpyyn-mmvmn',
        permanent: true,
      },
      {
        source: '/blog/aeo',
        destination: '/blog/What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change',
        permanent: true,
      },
      // Pardes Hanna location posts → consolidated local service page
      {
        source: '/blog/bnyyt-atrym-prds-chnh',
        destination: '/services/bniyat-atarim-pardes-hana',
        permanent: true,
      },
      // Blog cleanup: merged/deleted posts → canonical targets (content plan)
      {
        source: '/blog/building-websites-for-businesses',
        destination: '/blog/bnyyt-atrym-laskym-ktnym',
        permanent: true,
      },
      {
        source: '/blog/kmpyynym-mmvmnym',
        destination: '/blog/nyhvl-kmpyyn-mmvmn',
        permanent: true,
      },
      {
        source: '/blog/kydvm-mmvmn-ppc',
        destination: '/services/ppc',
        permanent: true,
      },
      {
        source: '/blog/top-webstack',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/kyshvrym-mhyrym',
        destination: '/blog/seo-tips-google-ranking-guide',
        permanent: true,
      },
      {
        source: '/blog/ptrvnvt-ai-mtkdmym',
        destination: '/blog/ptrvnvt-bynh-mlakvtyt',
        permanent: true,
      },
      {
        source: '/blog/thlyk-habvdh-shlnv',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/ady-pvn-tkshvrt',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/mvknym-lhtchyl',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/blog/htknvlvgyvt-shlnv',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/hchzvn-shlnv',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/shyrvty-ann',
        destination: '/services/cloud',
        permanent: true,
      },
      {
        source: '/blog/avdvt-hchbrh',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/bnyyh-vkydvm-atrym-mktsvayym',
        destination: '/services/web-development',
        permanent: true,
      },
      {
        source: '/blog/hshyrvtym-shlnv',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/blog/ai-laskym-ktnym',
        destination: '/blog/ptrvnvt-bynh-mlakvtyt',
        permanent: true,
      },
      {
        source: '/blog/kydvm-atrym-laskym-ktnym',
        destination: '/blog/seo-tips-google-ranking-guide',
        permanent: true,
      },
      {
        source: '/blog/pytvch-aplyktsyvt',
        destination: '/services/mobile-apps',
        permanent: true,
      },
      {
        source: '/blog/ptrvnvt-mschr-mtkdmym',
        destination: '/services/ecommerce',
        permanent: true,
      },
      {
        source: '/blog/hytrvnvt-shlnv',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/anlytyks-vmdydh',
        destination: '/services/analytics',
        permanent: true,
      },
      {
        source: '/blog/htsvvt-shlnv',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/3-hvravt-shymvsh',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/bnyyt-atry-vvrdprs',
        destination: '/services/wordpress',
        permanent: true,
      },
      {
        source: '/blog/kydvm-atrym',
        destination: '/services/seo',
        permanent: true,
      },
      {
        source: '/blog/3-mkvrvt-hmyda',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/hprvyktym-shlnv',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/blog/kblt-hchltvt-mbvssvt-dath',
        destination: '/services/analytics',
        permanent: true,
      },
      {
        source: '/blog/atrym-vprvyktym-mvtslchym',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/blog/tknvn-hgyrh-n',
        destination: '/services/web-development',
        permanent: true,
      },
      {
        source: '/blog/hvpkym-rayvn-lmtsyavt',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/blog/bnyyt-atrym-ktnym',
        destination: '/blog/bnyyt-atrym-laskym-ktnym',
        permanent: true,
      },
      {
        source: '/blog/svknvt-kydvm-atrym',
        destination: '/services/seo',
        permanent: true,
      },
      // Thin placeholder portfolio stubs → hub (orphan cleanup)
      {
        source: '/portfolio/project1',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/portfolio/project2',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/portfolio/project3',
        destination: '/portfolio',
        permanent: true,
      },
    ];
  },
}

module.exports = nextConfig
