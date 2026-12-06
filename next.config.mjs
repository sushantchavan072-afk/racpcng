/** @type {import('next').NextConfig} */

// Where the browser may send form data: this site, plus the optional form endpoint (Google Sheets answers from a second host).
const form = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';
const formOrigins = form ? [new URL(form).origin, ...(/script\.google\.com/.test(form) ? ['https://script.googleusercontent.com'] : [])] : [];
// Vercel's comment toolbar runs on preview deployments only.
const toolbar = process.env.VERCEL_ENV === 'preview' ? ['https://vercel.live'] : [];

// Pages are prerendered, so scripts cannot carry a per-request nonce: inline scripts stay allowed, but any script,
// frame or connection to another site is refused, and no other site may frame this one.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${toolbar.join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data: https://cdn.21st.dev",
  `connect-src 'self' ${[...formOrigins, ...toolbar].join(' ')}`,
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  `frame-src 'self' ${toolbar.join(' ')}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ').replace(/ +;/g, ';');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() { return [{ source: '/:path*', headers: securityHeaders }]; },
};
export default config;
