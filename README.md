# Airbnb UI Clone

A stay-search interface inspired by Airbnb, built with Next.js and TypeScript.

> Learning project for practising the Next.js App Router. Not affiliated with or endorsed by Airbnb. There is no booking or payment.

## Features

- Home page with a banner, nearby places, and stay categories
- Search bar with a date range picker and guest count
- Search results page driven by URL parameters
- Interactive Mapbox map with a marker and popup for each listing
- Responsive layout with Tailwind CSS

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Mapbox GL, react-date-range

## Run locally

Requires Node.js 18.17 or newer.

```bash
git clone https://github.com/AbdElRahman-7/Airbnb-clone.git
cd Airbnb-clone
npm install
```

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_BASE_URL=your_json_api_base_url
NEXT_PUBLIC_MAPBOX_KEY=your_mapbox_public_token
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_URL` | Base URL of the JSON source. The app requests `/b/4G1G`, `/b/VHHT`, and `/b/5NPS`. |
| `NEXT_PUBLIC_MAPBOX_KEY` | Mapbox public access token for the map |

Then start the app and open http://localhost:3000:

```bash
npm run dev
```

## Project structure

```text
app/
  components/   Page sections, header, listing card, and map
  search/       Search results page
  utils/api.ts  Data requests
```

## Current limitations

- The data source returns the same sample listings for every search.
- The filter buttons on the results page are visual only.
