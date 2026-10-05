/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Enable only after the new domain has working DNS and HTTPS.
      ...(process.env.ENABLE_DOMAIN_REDIRECTS === 'true'
        ? ['bossbanking.com.br', 'www.bossbanking.com.br', 'www.bossledger.com.br'].map((host) => ({
            source: '/:path*',
            has: [{ type: 'host', value: host.replaceAll('.', '\\.') }],
            destination: 'https://bossledger.com.br/:path*',
            permanent: true,
          }))
        : []),
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/inicio',
        destination: '/',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
