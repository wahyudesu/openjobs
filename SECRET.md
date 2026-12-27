Build a production-ready job aggregator that reads job listings and source URLs from an existing database. Users can browse, search, filter by category, sort, and bookmark jobs.

When a job is selected, render its original webpage in an in-app browser preview using **Lightpanda CDP (self-hosted on the server)** or **Steel Browser (self-hosted)**. Do not use Chromium as a fallback or rely on locally installed browsers. bukan untuk discreenshot yah

No authentication. Prioritize security, reliability, performance, and comprehensive testing. Follow production-grade engineering standards.

# list website yg disupport

- https://id.jobstreet.com/
- https://pintarnya.com/
- https://toploker.com/
- https://id.indeed.com/
- https://kitalulus.com/
- https://www.hiredtoday.com/
- https://www.linkedin.com/
- https://karir.com/
- https://www.getredy.id/
- https://glints.com/id/
- https://www.loker.id/
- https://karirhub.kemnaker.go.id/
- https://dealls.com/
- https://www.kalibrr.com/

# schema database

tiap 6 jam sekali ada sistem scrapping jobs dari list website tersebut untuk disimpan ke dalam db

# service yg digunakan

di vps mini pc, ada beberapa service open source yg di self host

- firecrawl
  https://docs.firecrawl.dev/contributing/self-host
- lightpanda
- steel
  https://steel.dev/docs/self-hosting/steel-browser
  https://steel.dev/docs/self-hosting/docker
  https://steel.dev/docs/self-hosting/configuration
- fastcrw
  https://docs.fastcrw.com/self-hosting
  tambahan
  https://github.com/daijro/camoucat

optimasi uptime dari dokploy dan coolify, besok mau aku optimize deh, fokus utk urusan mini pc ama server ginian

# stack

pnpm create better-t-stack@latest openjobs --frontend tanstack-start --backend self --runtime none --api none --auth none --payments none --database none --orm none --db-setup none --package-manager pnpm --git --web-deploy docker --server-deploy none --no-install --addons biome mcp skills turborepo --examples none

# deployment

siap utk dideploy di cloudflare dan self hosted via docker
alchemy?

# skills

# testing

Test the in-app browser preview on all supported job websites. Ensure each website can be opened and basic interactions work. Record the loading duration and whether the preview succeeds or fails. Prioritize finding the fastest and most stable provider for production.
