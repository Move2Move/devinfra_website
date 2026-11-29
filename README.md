# DevInfra

**A local-first developer infrastructure platform by [move2move](https://move2move.tech).**

DevInfra helps developers define, plan, deploy, and observe application infrastructure from their own workstation or CI runner. It combines a command-line interface, a local web console, and a standalone desktop application, with infrastructure state stored in SQLite.

This repository contains the **DevInfra product website, documentation, and download pages**. The CLI and desktop application source code are maintained separately.

## Features

- **Declarative configuration:** Define projects and services in `platform.yaml`.
- **Dependency-aware planning:** Preview CREATE, UPDATE, DELETE, and UNCHANGED operations using a directed acyclic graph (DAG), with confirmation gates for destructive changes.
- **Direct cloud operations:** Execute infrastructure operations through native cloud SDKs using credentials available in your local environment or CI runner.
- **Local state:** Track infrastructure in `.platform/state.db`, with transactional SQLite storage and drift detection.
- **Observability:** Inspect services, resource relationships, performance telemetry, deployment history, and audit events.
- **Workload simulation:** Explore workload and cost scenarios through the local dashboard.

### Deployment targets

| Service | Target | Typical use |
| --- | --- | --- |
| Static site | Object storage and edge CDN | Frontends, documentation, and static websites |
| Web application | Container service | FastAPI, Express, Django, and other application servers |
| Function | Serverless function and HTTP gateway | Webhooks and small APIs |
| Worker | Virtual machine | Background jobs and queue workers |

See the [CLI reference](./docs.html) and [deployment examples](./examples.html) for configuration details.

## Install the CLI

### Prerequisites

- Python 3.11 or newer.
- Cloud credentials configured through your environment, a credentials file, or an ambient role.
- Docker when building container images.

Install DevInfra as an isolated tool with uv:

```bash
uv tool install devinfra
```

Alternatively, install it with pip in an activated virtual environment:

```bash
pip install devinfra
```

## Quick start

From your application project directory, check your environment and initialize configuration:

```bash
devinfra version
devinfra configure show
devinfra doctor
devinfra init
```

Review the generated `platform.yaml`, then validate and preview the infrastructure changes:

```bash
devinfra validate
devinfra plan
```

When the plan is ready, deploy it to your configured cloud account:

```bash
devinfra deploy
devinfra status --drift
```

The [getting started guide](./getting-started.html) covers installation, configuration, and the full deployment workflow.

## Local dashboard

Launch the web console from your application project:

```bash
devinfra dashboard
```

Open `http://127.0.0.1:8765` to inspect the system overview, services catalog, infrastructure topology, telemetry, workload simulations, and deployment audit trail.

![DevInfra dashboard overview](./assets/dashboard/dashboard-overview.webp)

## Desktop application

DevInfra Desktop packages the local control plane and dashboard as a standalone application without requiring a separate Python setup.

The website currently lists release **v0.1.3**:

| Platform | Packages | Architecture |
| --- | --- | --- |
| Windows | User installer `.exe`, system installer `.msi`, portable `.zip` | x64 |
| Linux | Debian `.deb`, `.AppImage`, portable `.tar.gz` | x86_64 / amd64 |
| macOS | Application bundle `.zip` | Intel x64; Apple Silicon via Rosetta 2 |

Visit the [downloads page](./downloads.html) for package links, installation instructions, and SHA-256 checksums. Release metadata is available in the [manifest](./downloads/manifest.json) and [checksum file](./downloads/SHA256SUMS.txt).

Installer binaries are hosted on GitHub Releases and excluded from this repository. Their availability depends on the release assets being published and publicly accessible.

## Website development

The website uses plain HTML, CSS, and JavaScript. It has no package installation or build step and does not require the DevInfra CLI to run.

### Appearance

The header uses compact navigation controls and a circular theme toggle, with a neutral charcoal palette in dark mode inspired by [GitAtlas](https://www.gitatlas.me/). Use the sun/moon icon in the navigation to switch between light and dark mode on every page. The site follows your system preference until you choose a theme, then saves your choice in browser local storage across page navigation and future visits. The toggle supports keyboard navigation and announces its state to assistive technology. If browser storage is unavailable, the selected theme remains active for the current page.

### Repository structure

| Path | Purpose |
| --- | --- |
| [index.html](./index.html) | Product overview and feature showcase |
| [getting-started.html](./getting-started.html) | Installation and first deployment guide |
| [docs.html](./docs.html) | Configuration, CLI reference, and dashboard documentation |
| [examples.html](./examples.html) | Deployment examples |
| [downloads.html](./downloads.html) | Desktop downloads and installation instructions |
| [style.css](./style.css) | Shared styles and responsive layouts |
| [theme.js](./theme.js) | Theme initialization, system preference, and persistent theme toggle |
| [main.js](./main.js) | Navigation, interactive components, and platform detection |
| [assets/dashboard/](./assets/dashboard/) | Dashboard screenshots |
| [downloads/](./downloads/) | Release manifest, checksums, and distribution notes |
| [vercel.json](./vercel.json) | Static deployment configuration |

Open [index.html](./index.html) directly for a quick preview, or serve the repository root with a local static HTTP server. Keep shared navigation and release information consistent across pages when making changes.

## Deploy on Vercel

1. Import `Move2Move/devinfra_website` into Vercel or run `vercel` from this directory.
2. Set the framework preset to **Other** and leave the root directory at the repository root. The checked-in `vercel.json` sets the output directory to `.`.
3. Leave install and build commands empty, then deploy.
4. Check `/`, `/downloads.html`, `/style.css`, `/main.js`, `/downloads/manifest.json`, and `/downloads/SHA256SUMS.txt` on the deployment URL.

The large desktop installers are excluded from Git and are linked from the GitHub `v0.1.3` release. Before promoting the deployment, make the release publicly accessible and confirm that every installer URL on the download page resolves. Vercel hosts the website and the two small release metadata files, not the installers.

The DevInfra control plane runs locally on users' machines; it is not hosted by this website deployment.

## Web Analytics

All five HTML pages include Vercel's plain HTML Web Analytics integration. No npm package or build step is required.

1. Open the Vercel project and enable **Analytics** if it is not already enabled.
2. Deploy these changes after enabling Analytics.
3. Visit the deployed site and navigate between pages, then check the project's Analytics dashboard for page views.

Vercel serves `/_vercel/insights/script.js` on the deployment; this endpoint is unavailable when opening the HTML locally. If the deployed script returns 404, confirm Analytics is enabled and redeploy. Content blockers can prevent analytics requests.

See the [Vercel Web Analytics guide](https://vercel.com/docs/analytics/quickstart) for setup details.

## Maintaining a release

1. Upload the installer binaries to a publicly accessible GitHub Release.
2. Update versions, filenames, sizes, and package URLs across the website, including platform-specific links in [main.js](./main.js).
3. Update the [release manifest](./downloads/manifest.json), [SHA-256 checksums](./downloads/SHA256SUMS.txt), and checksum table on the [downloads page](./downloads.html) using the actual release artifacts.
4. Check download links, platform detection, and installation instructions on the deployed site.

## About

DevInfra is a product by [move2move](https://move2move.tech). Explore the [product overview](./index.html), [documentation](./docs.html), or [examples](./examples.html) to learn more.
