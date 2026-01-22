import { dev } from '$app/environment';
import { injectAnalytics } from '@vercel/analytics/sveltekit';

// Inject Vercel Web Analytics
injectAnalytics({ mode: dev ? 'development' : 'production' });

// Enable prerendering for static site generation
export const prerender = true;
export const ssr = false;
