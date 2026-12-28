import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';
import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

const withVanillaExtract = createVanillaExtractPlugin();

// The policy is explained in docs/security.md.
function securityHeaders(isDevServer: boolean) {
  const csp = [
    "default-src 'self'",
    // React's development build needs eval. Production must never allow it.
    `script-src 'self' 'unsafe-inline'${isDevServer ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://api.web3forms.com",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');

  return [
    { key: 'Content-Security-Policy', value: csp },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ];
}

export default function config(phase: string): NextConfig {
  // Without these the build passes, but the links point to localhost and the contact form is gone.
  for (const name of ['VERCEL_PROJECT_PRODUCTION_URL', 'NEXT_PUBLIC_WEB3FORMS_KEY']) {
    if (process.env.VERCEL_ENV === 'production' && !process.env[name]) throw new Error(`${name} is missing. See docs/tasks/017-launch.md.`);
  }
  return withVanillaExtract({
    // Otherwise `next dev` writes its own instructions into our AGENTS.md.
    agentRules: false,
    poweredByHeader: false,
    experimental: { agentUpgrade: false },
    headers: async () => [{ source: '/:path*', headers: securityHeaders(phase === PHASE_DEVELOPMENT_SERVER) }],
  });
}
