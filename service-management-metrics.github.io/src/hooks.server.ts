// app.html can't see the route's locale, so this hook sets <html lang> and dir
// for every /<locale>/ page. Under adapter-static that happens at build time.
import type { Handle } from '@sveltejs/kit/hooks';

const RTL_LANGUAGES = new Set(['ar', 'fa', 'he', 'ur']);

export const handle: Handle = async ({ event, resolve }) => {
  const locale = (event.params as { locale?: string }).locale;
  if (!locale) return resolve(event);

  const dir = RTL_LANGUAGES.has(locale.split('-')[0]) ? 'rtl' : 'ltr';

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace(/<html lang="[^"]*"/, `<html lang="${locale}" dir="${dir}"`)
  });
};
