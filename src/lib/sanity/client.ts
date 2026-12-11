// Sanity client for the site build. The Studio is a separate app (studio/), so the site needs only @sanity/client.
// Static site: data is read once at build time straight from the API, without the CDN cache.
import { createClient } from '@sanity/client';
import { apiVersion, dataset, projectId } from '../../../sanity/env';

export const sanityClient = createClient({ projectId, dataset, apiVersion, useCdn: false });
