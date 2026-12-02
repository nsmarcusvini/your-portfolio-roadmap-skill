// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL in Vercel (e.g. https://your-domain.com) to emit canonical,
// hreflang and og:image absolute URLs.
// Private studies admin: injected only for `astro dev` (see src/admin/admin.astro).
// It is not part of any production build, so there is nothing to find on the live site.
const devOnlyAdmin = () => ({
  name: 'dev-only-admin',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') injectRoute({ pattern: '/admin', entrypoint: './src/admin/admin.astro' });
    },
  },
});

export default defineConfig({
  integrations: [devOnlyAdmin()],
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
});
