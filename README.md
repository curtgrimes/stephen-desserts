# Stephen 3D Desserts App

**Demo: https://desserts.stephenfuchs.net**

This Next.js project shows swipeable cards with 3D dessert renders and recipes.



## Development

### With a devcontainer (recommended)

This repo ships a standard `.devcontainer/devcontainer.json` (image-based only —
no compose, no features). It works with any devcontainer-capable editor:

1. Make sure Docker or Podman is installed and running.
   - If you use **Podman** instead of Docker, set the container engine in your
     editor's settings: search for `dev.containers.dockerPath` (both extensions
     above use this key) and set it to `podman`.
1. Install a devcontainer extension for your editor:
   - **VS Code:** the official [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
     extension — nothing else to configure.
   - **VSCodium:** [open-remote-devcontainer](https://open-vsx.org/extension/mythreyak/open-remote-devcontainer)
     from Open VSX (publisher: **MythreyaK**), then enable its proposed API
     (**Preferences: Configure Runtime Arguments** → add
     `"enable-proposed-api": ["mythreyak.open-remote-devcontainer"]` to `argv.json`, then restart).
1. Open this folder in your editor, then run **Open workspace in container**
   (VS Code: **Dev Containers: Reopen in Container**) from the command palette.
1. Dependencies are installed automatically (`pnpm install --frozen-lockfile`). Run `pnpm dev`
   in the integrated terminal; port 3000 is forwarded to your host automatically.

### Without a container

1. Clone this repo
1. In the root of this repository, install dependencies by running `pnpm install`
1. Start the development server locally by running `pnpm dev`. It will give you a localhost URL you can navigate to.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Adding a New Year

1. Run `pnpm generate-new-year <YYYY>` (e.g. `pnpm generate-new-year 2026`). This scaffolds `data/desserts/<YYYY>.ts` and regenerates `data/desserts/index.ts`, making the new year current — the landing redirect, year navigation, and headings all follow automatically.
1. Fill in the dessert entries in the new file (it contains a commented-out example entry).
1. Add the 3D models to `public/static/models/<YYYY>/<slug>/` and point each entry's `model.path` at its `.gltf`.

No component or page changes are needed.

## Next.js Resources

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Next.js GitHub Repository](https://github.com/vercel/next.js/)
- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
