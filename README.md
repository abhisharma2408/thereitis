# There It Is

A 2D spot-the-difference memory game. Memorise the room for 10 seconds, then find the objects that moved, across 10 levels. You have three lives.

Built with React, TypeScript, Vite and SVG.

## Run locally

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/abhisharma2408/thereitis.git
cd thereitis
npm install
npm run dev
```

Open the address shown in the terminal.

## Build

```bash
npm run build     # output goes to dist/
npm run preview   # test the build locally
```

## Deploy

The game is a static site with no backend or environment variables. Fork the repo first, then pick one option.

### Vercel

Import your fork at https://vercel.com/new. Keep the detected Vite settings and click Deploy.

### Netlify

Add a new site from your fork. Build command: `npm run build`. Publish directory: `dist`.

### GitHub Pages

```bash
npm run build -- --base=/thereitis/
npx gh-pages@6 -d dist
```

Then in your fork, go to Settings > Pages, choose "Deploy from a branch" and select `gh-pages`.
If you renamed the repo, use its name in `--base`.
