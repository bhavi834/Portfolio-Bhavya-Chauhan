/** @type {import('next').NextConfig} */
const config = {
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  // Demonstrations used to live on the home page, so links shared then still arrive.
  async redirects() {
    return [{ source: '/', has: [{ type: 'query', key: 'demo', value: '(?<demo>alertlens|safevision|restovyn)' }], destination: '/projects/:demo#demo', permanent: true }];
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'Content-Security-Policy', value: "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'" },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
};
export default config;
