import type { APIRoute } from 'astro';
import { site } from '../site';
export const GET: APIRoute = () => new Response(site.indexingEnabled ? `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n` : `User-agent: *\nAllow: /\n`, { headers:{'Content-Type':'text/plain; charset=utf-8'} });
