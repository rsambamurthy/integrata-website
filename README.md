# Integrata website

The site at https://www.integratatech.ai. Railway deploys every push to `main`.

- `index.ts`: the whole site. Product text lives once, in the `P` list; founders are in `TEAM`.
- `img/`: real product screens with sample data. For each product: `<slug>-1` (main), `-2` and `-3` (details), `-c` (close-up for the home page and phones). After replacing a picture, update its size in `SIZES`.
- `logo.png`: the logo.

Run it: `bun index.ts`, then open http://localhost:3000.
Plain HTML copy for another host: `EXPORT_DIR=out bun index.ts`.
