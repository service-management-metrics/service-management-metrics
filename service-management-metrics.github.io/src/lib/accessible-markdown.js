// @ts-nocheck: plain marked token objects
// Markup fixes shared by every rendered Markdown page.
//
//   - A link whose text is a full URL shows it without the "https://", which
//     reads better and counts as descriptive link text.
//   - A task list checkbox is named after its item, so screen readers can say
//     what it belongs to.
//   - In a table with an empty top-left cell, the first column holds the row
//     headers, so mark them up as such.

const escapeAttribute = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const plainText = (markdown) =>
  markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();

function nameCheckboxes(tokens, label) {
  for (const token of tokens ?? []) {
    if (token.type === 'checkbox') token.label = label;
    else if (token.type === 'paragraph' || token.type === 'text') nameCheckboxes(token.tokens, label);
  }
}

export const accessibleMarkup = {
  walkTokens(token) {
    if (token.type === 'link') {
      const [only, ...others] = token.tokens ?? [];
      if (only?.type === 'text' && !others.length && /^https?:\/\/\S+$/i.test(only.text)) {
        // marked renders an autolink from `text`, other links from `tokens`.
        const shown = only.text.replace(/^https?:\/\//i, '').replace(/\/$/, '');
        only.text = shown;
        token.text = shown;
      }
    } else if (token.type === 'table' && token.header.length > 1 && !token.header[0].text.trim()) {
      token.header[0].header = false;
      for (const row of token.rows) row[0].header = true;
    } else if (token.type === 'list_item' && token.task) {
      nameCheckboxes(token.tokens, plainText(token.text.replace(/^\s*\[[ xX]\]\s*/, '').split('\n')[0]));
    }
  },
  renderer: {
    checkbox(token) {
      if (!token.label) return false;
      const checked = token.checked ? 'checked="" ' : '';
      return `<input ${checked}disabled="" type="checkbox" aria-label="${escapeAttribute(token.label)}"> `;
    }
  }
};
