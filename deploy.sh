#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ ! -f node_modules/.bin/wrangler ]]; then npm install; fi
echo "Building Sydney Nova Scotia Shore Excursions..."
npm run build
echo "Deploying to Cloudflare..."
npx wrangler deploy -c wrangler.jsonc
echo ""
echo "Done. If sydneynsshoreexcursions.com still shows 404:"
echo "  Workers & Pages → sydney-ns-shore-excursions → Settings → Domains"
echo "  → Add sydneynsshoreexcursions.com and www.sydneynsshoreexcursions.com"
echo "  (Remove those domains from any other Pages/Worker project first.)"
