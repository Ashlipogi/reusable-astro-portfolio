// @ts-check
import { defineConfig } from 'astro/config';

const configuredSiteUrl = process.env.PUBLIC_SITE_URL?.trim();
let productionSiteUrl;

if (configuredSiteUrl) {
  try {
    const parsedSiteUrl = new URL(configuredSiteUrl);
    if (parsedSiteUrl.protocol === 'https:' && parsedSiteUrl.hostname !== 'localhost') {
      productionSiteUrl = parsedSiteUrl.origin;
    }
  } catch {
    // Leave Astro's site unset until a valid production URL is configured.
  }
}

export default defineConfig(productionSiteUrl ? { site: productionSiteUrl } : {});
