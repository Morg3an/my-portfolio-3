/** The one place that sets where the site lives. Vercel gives its main address to every build. */
export const address = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3100';
