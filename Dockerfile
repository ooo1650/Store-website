# Premium Shoe website BUILDER for the local production-style stack (docker-compose.prod.yml, service `site`).
# Production does not use it: Cloudflare Pages builds the same static export from the repo.
# It builds the static site from the running backend's public API and copies it into the `site` volume, which
# Caddy serves. Rebuild after changing products: `make prod-site`.

FROM node:22-alpine
WORKDIR /repo
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
COPY admin/package.json admin/
COPY storefront/package.json storefront/
COPY packages/brand/package.json packages/brand/
RUN --mount=type=cache,target=/root/.npm npm ci --workspace storefront --include-workspace-root=false
COPY packages/brand packages/brand
COPY storefront storefront
# API_BASE_URL, NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_API_BASE come from compose at run time (the build needs the API).
CMD ["sh", "-c", "npm run build -w storefront && rm -rf /site/* && cp -r storefront/out/. /site/ && echo 'site built'"]
