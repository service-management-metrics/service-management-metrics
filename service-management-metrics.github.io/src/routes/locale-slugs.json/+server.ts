import { json } from '@sveltejs/kit';
import { localeSlugMap } from '#lib/server/book.js';

// One static copy of the cross-locale topic slug map, fetched on demand by the
// language picker, instead of a copy embedded in every prerendered page.
export const prerender = true;

export function GET() {
  return json(localeSlugMap());
}
