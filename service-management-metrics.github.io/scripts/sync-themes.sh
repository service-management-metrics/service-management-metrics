#!/bin/sh
# Copy the Lily reference themes from the installed npm package into static/.
#
# `@lilydesignsystem/themes` is CSS-only (see index.md), with no `<link>` or
# bundler build step for the runtime, per-theme swap `theme-picker` needs —
# each stylesheet has to exist as its own static file the picker can point a
# `<link href>` at. `static/assets/themes/` is therefore a generated copy, not
# hand-maintained source: this script is the only thing that should write to
# it. It reruns automatically after every `pnpm install` (see package.json's
# `postinstall`), so the directory is gitignored rather than committed — unlike
# `src/content/`, there is nothing here to review or diff by hand.
#
# Every theme is copied, including the national and public-body ones (NHS,
# GOV.UK, USWDS, and others), because the spec asks for all Lily default themes:
# see spec/lily-design-system-svelte-with-picker-bar/index.md. They are a
# reader's display choice and do not imply any affiliation.
#
# Usage:
#   ./scripts/sync-themes.sh

set -eu

here=$(cd "$(dirname "$0")/.." && pwd)
source_dir="$here/node_modules/@lilydesignsystem/themes/dist"
destination="$here/static/assets/themes"

if [ ! -d "$source_dir" ]; then
    echo "No @lilydesignsystem/themes package found at $source_dir" >&2
    echo "Run pnpm install first." >&2
    exit 1
fi

# Remove first so a theme renamed or removed upstream doesn't linger here as
# a stale file the picker never offers but the site still ships.
rm -rf "$destination"
mkdir -p "$destination"

total=0
for theme_file in "$source_dir"/*.css; do
    cp "$theme_file" "$destination/$(basename "$theme_file")"
    total=$((total + 1))
done

echo "Synced $total themes to static/assets/themes/ from @lilydesignsystem/themes"
