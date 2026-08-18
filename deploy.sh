#!/usr/bin/env bash
# Builds both locales and ships each to its own Vercel project.
set -euo pipefail

staging="$(mktemp -d)"
trap 'rm -rf "$staging"' EXIT

npm run build
cp -R dist "$staging/valentine-ko"

VITE_LOCALE=ja npm run build
cp -R dist "$staging/valentine-ja"

for locale in ko ja; do
  echo "--- deploying valentine-$locale"
  (cd "$staging/valentine-$locale" && vercel deploy --prod --yes)
done
